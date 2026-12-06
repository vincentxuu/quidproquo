// Runs the model's workspace tools on the GitHub Actions VM itself (ADR 0009): the same
// RunnerHandle the sandbox implements, backed by Node's child_process and fs.
import { spawn } from 'node:child_process'
import { glob, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, resolve } from 'node:path'
import type { ExecResult, GrepResult, RunnerHandle } from '../../src/lib/agent/runner/types'
import { applyEdit } from '../../src/lib/agent/runner/actions-tools'

/** One shell command; a stuck command fails instead of eating the job's time. */
const COMMAND_TIMEOUT_MS = 15 * 60 * 1000
const MAX_CAPTURE_BYTES = 4 * 1024 * 1024

export function runCommand(
  argv: string[],
  options: { cwd: string; env: Record<string, string>; timeoutMs?: number },
): Promise<ExecResult> {
  return new Promise((done) => {
    const child = spawn(argv[0], argv.slice(1), { cwd: options.cwd, env: options.env, stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    const append = (current: string, chunk: Buffer) => (current.length < MAX_CAPTURE_BYTES ? current + chunk.toString() : current)
    child.stdout.on('data', (chunk: Buffer) => { stdout = append(stdout, chunk) })
    child.stderr.on('data', (chunk: Buffer) => { stderr = append(stderr, chunk) })
    const timer = setTimeout(() => {
      stderr += `\n[runner] command timed out after ${Math.round((options.timeoutMs ?? COMMAND_TIMEOUT_MS) / 1000)}s`
      child.kill('SIGKILL')
    }, options.timeoutMs ?? COMMAND_TIMEOUT_MS)
    child.on('error', (error) => {
      clearTimeout(timer)
      done({ stdout, stderr: stderr + String(error), exitCode: 127 })
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      done({ stdout, stderr, exitCode: code ?? 1 })
    })
  })
}

export class LocalRunnerHandle implements RunnerHandle {
  providerId = 'actions'
  networkMode = 'full' as const

  constructor(
    public sessionId: string,
    private root: string,
    private childEnv: Record<string, string>,
  ) {}

  private path(p: string): string {
    return isAbsolute(p) ? p : resolve(this.root, p)
  }

  exec(command: string[]): Promise<ExecResult> {
    return runCommand(command, { cwd: this.root, env: this.childEnv })
  }

  readFile(path: string): Promise<string> {
    return readFile(this.path(path), 'utf8')
  }

  async writeFile(path: string, content: string): Promise<void> {
    const target = this.path(path)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, content, 'utf8')
  }

  async edit(path: string, oldString: string, newString: string, replaceAll: boolean): Promise<string> {
    const target = this.path(path)
    const result = applyEdit(await readFile(target, 'utf8'), oldString, newString, replaceAll)
    if (!result.ok) throw new Error(result.error)
    await writeFile(target, result.content, 'utf8')
    return `replaced ${result.replaced} occurrence(s) in ${path}`
  }

  async glob(pattern: string): Promise<string[]> {
    const files: string[] = []
    for await (const entry of glob(pattern, { cwd: this.root, exclude: (p: string) => /(^|\/)(node_modules|\.git)(\/|$)/.test(p) })) {
      files.push(String(entry))
      if (files.length >= 2000) break
    }
    return files.sort()
  }

  async grep(pattern: string, paths: string[]): Promise<GrepResult[]> {
    const result = await this.exec(['grep', '-rnE', '--exclude-dir=node_modules', '--exclude-dir=.git', '--', pattern, ...paths])
    // grep exits 1 when nothing matched and 2 on a bad pattern or path.
    if (result.exitCode === 2) throw new Error(result.stderr.trim() || 'grep failed')
    if (result.exitCode !== 0) return []
    return result.stdout.trim().split('\n').filter(Boolean).slice(0, 500).map((line) => {
      const [file, lineStr, ...rest] = line.split(':')
      return { file, line: parseInt(lineStr, 10), content: rest.join(':') }
    })
  }

  /** Saving happens in the workflow's separate save step, which holds the push token. */
  async stop(): Promise<void> {}
}

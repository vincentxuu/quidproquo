/**
 * The repository overview a run with a checked-out repo starts with: branch, latest commit, top-level
 * files and common entry files, read from /workspace. Shared by the sandbox and GitHub Actions runners.
 */
import type { RunnerHandle } from './runner/types'

function truncateForPrompt(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}\n...[truncated]`
}

function shellSingleQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`
}

export async function buildRepoContext(runner: RunnerHandle, repo: string, branch?: string): Promise<string> {
  const overviewScript = [
    'cd /workspace',
    'printf "Repository: "',
    'printf "%s\\n" ' + shellSingleQuote(repo),
    branch ? 'printf "Requested branch: "' : '',
    branch ? 'printf "%s\\n" ' + shellSingleQuote(branch) : '',
    'printf "Current branch: "',
    'git rev-parse --abbrev-ref HEAD 2>/dev/null || true',
    'printf "Latest commit: "',
    'git log -1 --oneline 2>/dev/null || true',
    'echo ""',
    'echo "Top-level files:"',
    'find . -maxdepth 2 -type f | sed "s#^./##" | sort | head -120',
  ].filter(Boolean).join('\n')

  const docsScript = [
    'cd /workspace',
    'for file in README.md readme.md README package.json pnpm-workspace.yaml pyproject.toml Cargo.toml go.mod deno.json deno.jsonc wrangler.toml wrangler.jsonc; do',
    '  if [ -f "$file" ]; then',
    '    echo ""',
    '    echo "----- $file -----"',
    '    sed -n "1,120p" "$file"',
    '  fi',
    'done',
  ].join('\n')

  const [overview, docs] = await Promise.all([
    runner.exec(['sh', '-lc', overviewScript]).catch((error) => ({ exitCode: 1, stdout: '', stderr: String(error) })),
    runner.exec(['sh', '-lc', docsScript]).catch((error) => ({ exitCode: 1, stdout: '', stderr: String(error) })),
  ])

  const overviewText = overview.stdout || overview.stderr
  const docsText = docs.stdout || docs.stderr
  return truncateForPrompt([
    'A GitHub repository is already cloned at /workspace for this session.',
    'Use this repository context when answering. If the request needs details not shown here, say which file or command is needed instead of claiming no repository context exists.',
    'You are on this session\'s own branch. Your changes are committed and pushed to the branch checked out when the run ends; switch branches only when the instructions name a branch to push to.',
    '',
    '--- Repository overview ---',
    overviewText,
    '',
    '--- Entry files ---',
    docsText || 'No common entry files found.',
  ].join('\n'), 18_000)
}

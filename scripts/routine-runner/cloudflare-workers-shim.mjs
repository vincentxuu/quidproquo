// Stands in for the `cloudflare:workers` module when src/lib code runs on Node in the routine
// runner (ADR 0009): `env` is the process environment, so provider keys come from job secrets.
export const env = process.env

export class DurableObject {
  constructor(ctx, env) {
    this.ctx = ctx
    this.env = env
  }
}

export class WorkflowEntrypoint {
  constructor(ctx, env) {
    this.ctx = ctx
    this.env = env
  }
}

import { useState, useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { describeCron } from "@/lib/agent/routine-schedule";
import { DEFAULT_MODEL_LABEL, RoutineFormDialog, type RoutineRow } from "./RoutineForm";

type RunNowState =
  | { status: "idle" }
  | { status: "starting" }
  | { status: "started"; sessionId: string }
  | { status: "error"; message: string };

interface LastFailure {
  sessionId: string;
  failedAt: number;
  consecutive: number;
  message: string;
  action: { label: string; href?: string };
}

interface RunData {
  id: string;
  status: string;
  created_at: string | number;
}

export default function RoutineDetail({ routineId }: { routineId: string }) {
  const [routine, setRoutine] = useState<RoutineRow | null>(null);
  const [runs, setRuns] = useState<RunData[]>([]);
  const [lastFailure, setLastFailure] = useState<LastFailure | null>(null);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const [runFilter, setRunFilter] = useState("");
  const [runSearch, setRunSearch] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [runNow, setRunNow] = useState<RunNowState>({ status: "idle" });
  const [toggling, setToggling] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/routines/${encodeURIComponent(routineId)}`);
      const data = (await res.json()) as {
        routine?: RoutineRow;
        runs?: RunData[];
        lastFailure?: LastFailure | null;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error === "not found" ? "找不到這個排程任務" : data.error || "載入失敗");
        return;
      }
      setRoutine(data.routine ?? null);
      setRuns(data.runs ?? []);
      setLastFailure(data.lastFailure ?? null);
    } catch {
      setError("載入失敗");
    }
  }, [routineId]);

  useEffect(() => {
    load();
  }, [load]);

  const filteredRuns = runs.filter((r) => {
    if (runFilter && r.status !== runFilter) return false;
    if (runSearch && !r.id.toLowerCase().includes(runSearch.toLowerCase()))
      return false;
    return true;
  });

  const loadTranscript = useCallback(
    async (sid: string) => {
      try {
        const r = await fetch(`/api/admin/sessions/${sid}`);
        const d = (await r.json()) as {
          messages?: { role: string; content_json: string; tool_name?: string }[];
          error?: string;
        };
        if (!r.ok) {
          setTranscript(d.error || "not found");
          return;
        }
        const msgs = d.messages ?? [];
        setTranscript(
          msgs
            .map(
              (m) =>
                `[${m.role}] ${JSON.parse(m.content_json)}${m.tool_name ? " (" + m.tool_name + ")" : ""}`
            )
            .join("\n\n") || "(no messages)"
        );
      } catch {
        setTranscript("Failed to load");
      }
    },
    []
  );

  const handleRunNow = async () => {
    if (runNow.status === "starting") return;
    setRunNow({ status: "starting" });
    try {
      const res = await fetch(`/api/admin/routines/${encodeURIComponent(routineId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        sessionId?: string;
        error?: string;
      };
      if (!res.ok || !data.sessionId) {
        setRunNow({ status: "error", message: data.error || `啟動失敗（HTTP ${res.status}）` });
        return;
      }
      setRunNow({ status: "started", sessionId: data.sessionId });
      // The new run is already in agent_sessions; refresh so it shows in the run list.
      load();
    } catch {
      setRunNow({ status: "error", message: "網路錯誤，請稍後再試" });
    }
  };

  // Pausing keeps the routine and its runs; resuming starts from the next scheduled slot.
  const handleToggleEnabled = async (next: boolean) => {
    if (toggling) return;
    setToggling(true);
    setActionError("");
    try {
      const res = await fetch(`/api/admin/routines/${encodeURIComponent(routineId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: next }),
      });
      const data = (await res.json().catch(() => ({}))) as { routine?: RoutineRow; error?: string };
      if (!res.ok || !data.routine) {
        setActionError(`${next ? "恢復" : "暫停"}失敗：${data.error || `HTTP ${res.status}`}`);
        return;
      }
      setRoutine(data.routine);
    } catch {
      setActionError("網路錯誤，請稍後再試");
    } finally {
      setToggling(false);
    }
  };

  // Deleting removes the routine only; its past runs stay under /admin/sessions.
  const handleDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    setActionError("");
    try {
      const res = await fetch(`/api/admin/routines/${encodeURIComponent(routineId)}`, { method: "DELETE" });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setActionError(`刪除失敗：${data.error || `HTTP ${res.status}`}`);
        setDeleteOpen(false);
        return;
      }
      window.location.href = "/admin/routines";
    } catch {
      setActionError("網路錯誤，請稍後再試");
      setDeleteOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  if (error) {
    return (
      <p className="py-8 text-center text-sm text-destructive">{error}</p>
    );
  }

  if (!routine) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        載入中…
      </p>
    );
  }

  const connectors = (() => {
    try {
      const parsed = JSON.parse(routine.connectors || "[]");
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  })();
  const enabled = routine.enabled === true || routine.enabled === 1;
  const starting = runNow.status === "starting";

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-foreground">{routine.name}</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            編輯
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleToggleEnabled(!enabled)} disabled={toggling}>
            {toggling ? (enabled ? "暫停中…" : "恢復中…") : enabled ? "暫停" : "恢復"}
          </Button>
          <Button variant="danger-soft" size="sm" onClick={() => setDeleteOpen(true)}>
            刪除
          </Button>
          <Button size="sm" onClick={handleRunNow} disabled={starting}>
            {starting ? "啟動中…" : "立即執行"}
          </Button>
        </div>
      </div>

      <RoutineFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        mode="edit"
        routine={routine}
        onSaved={(saved) => {
          setRoutine(saved);
          load();
        }}
      />

      <Dialog open={deleteOpen} onOpenChange={(open) => !deleting && setDeleteOpen(open)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>刪除「{routine.name}」？</DialogTitle>
            <DialogDescription>
              刪除後不會再自動執行，也無法復原。過去的執行紀錄仍保留在 Sessions。只想先停一陣子的話，用「暫停」就好。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteOpen(false)} disabled={deleting}>
              取消
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={deleting}>
              {deleting ? "刪除中…" : "確定刪除"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {actionError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          <span>{actionError}</span>
          <Button variant="ghost" size="sm" onClick={() => setActionError("")}>
            關閉
          </Button>
        </div>
      )}

      {runNow.status === "started" && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card p-3 text-sm">
          <span>
            已開始執行：
            <a href={`/admin/sessions/${encodeURIComponent(runNow.sessionId)}`} className="font-mono underline">
              {runNow.sessionId}
            </a>
          </span>
          <Button variant="ghost" size="sm" onClick={() => setRunNow({ status: "idle" })}>
            關閉
          </Button>
        </div>
      )}
      {runNow.status === "error" && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          <span>立即執行失敗：{runNow.message}</span>
          <Button variant="ghost" size="sm" onClick={() => setRunNow({ status: "idle" })}>
            關閉
          </Button>
        </div>
      )}

      {/* The latest run's outcome; it clears when a later run succeeds. */}
      {lastFailure && (
        <div role="alert" className="flex flex-col gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-0.5">
            <div className="font-semibold text-destructive">
              最近一次執行失敗{lastFailure.consecutive > 1 ? `（連續 ${lastFailure.consecutive} 次）` : ""}：{lastFailure.message}
            </div>
            <div className="text-xs text-muted-foreground">
              {new Date(lastFailure.failedAt).toLocaleString()} ·{" "}
              {lastFailure.action.href ? (
                <a href={lastFailure.action.href} className="underline">{lastFailure.action.label}</a>
              ) : (
                lastFailure.action.label
              )}
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <a href={`/admin/sessions/${encodeURIComponent(lastFailure.sessionId)}`}>
              <Button variant="outline" size="sm">查看紀錄</Button>
            </a>
            <Button size="sm" onClick={handleRunNow} disabled={starting}>立即執行</Button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        {/* Left: Config + Runs */}
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-3 text-sm font-semibold">設定</h3>
            <div className="space-y-1.5 text-sm">
              <div className="flex gap-2">
                <span className="text-muted-foreground">狀態：</span>
                <Badge variant={enabled ? "default" : "secondary"}>
                  {enabled ? "啟用" : "暫停"}
                </Badge>
              </div>
              <div>
                <span className="text-muted-foreground">觸發方式：</span>
                {routine.trigger_type === "schedule"
                  ? `排程 · ${describeCron(routine.cron)}`
                  : routine.trigger_type === "api"
                    ? "API"
                    : routine.trigger_type}
              </div>
            </div>

            <h3 className="mb-2 mt-4 text-sm font-semibold">執行時使用</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">存放庫</dt>
              <dd className="min-w-0 break-words">{routine.repo || "無"}</dd>
              <dt className="text-muted-foreground">連接器</dt>
              <dd className="min-w-0 break-words">{connectors.join(", ") || "無"}</dd>
              <dt className="text-muted-foreground">模型</dt>
              <dd className="min-w-0 break-words">{routine.model || `預設 · ${DEFAULT_MODEL_LABEL}`}</dd>
            </dl>

            <h3 className="mb-2 mt-4 text-sm font-semibold">指示</h3>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-3 text-xs">
              {routine.instructions || "（未填寫）"}
            </pre>

            <h3 className="mb-2 mt-4 text-sm font-semibold">Runs</h3>
            <div className="mb-2 flex gap-2">
              <input
                placeholder="Filter"
                value={runFilter}
                onChange={(e) => setRunFilter(e.target.value)}
                className="w-20 rounded-md border border-input bg-background px-2 py-1 text-xs placeholder:text-muted-foreground focus:border-ring focus:outline-none"
              />
              <input
                placeholder="Search runs"
                value={runSearch}
                onChange={(e) => setRunSearch(e.target.value)}
                className="flex-1 rounded-md border border-input bg-background px-2 py-1 text-xs placeholder:text-muted-foreground focus:border-ring focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              {filteredRuns.length === 0 ? (
                <p className="py-4 text-center text-xs text-muted-foreground">
                  No fires yet
                </p>
              ) : (
                filteredRuns.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => loadTranscript(r.id)}
                    className="flex w-full items-center justify-between rounded-md border border-border bg-background p-2 text-left text-xs transition-colors hover:border-primary/40"
                  >
                    <span>
                      {r.id.slice(0, 8)} ·{" "}
                      <Badge
                        variant={
                          r.status === "done"
                            ? "default"
                            : r.status === "failed"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-(length:--fs-2xs)"
                      >
                        {r.status}
                      </Badge>{" "}
                      · {new Date(r.created_at).toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">›</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Session transcript */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-2 text-sm font-semibold">Session</h3>
          <p className="mb-3 text-xs text-muted-foreground">
            Continues in the same session across runs.
          </p>
          <pre className="max-h-[50vh] min-h-[300px] overflow-auto whitespace-pre-wrap rounded-md bg-muted p-3 text-xs">
            {transcript || "Click a run to view transcript"}
          </pre>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

interface Routine {
  id: string;
  name: string;
  trigger_type: string;
  enabled: number | boolean;
  behavior_auto_fix_pr: number | boolean;
  behavior_auto_create_pr: number | boolean;
}

function toBool(v: number | boolean | undefined): boolean {
  return v === true || v === 1;
}

export default function BehaviorManager() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/routines");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { routines?: Routine[] };
        setRoutines(data.routines ?? []);
      } catch {
        setLoadError("載入失敗，請重新整理再試一次。");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="載入中">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-xl border border-border bg-card p-6">
            <div className="h-4 w-1/3 rounded bg-muted" />
            <div className="mt-3 h-3 w-2/3 rounded bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  if (loadError) {
    return (
      <Card>
        <CardContent>
          <p className="text-sm text-destructive">{loadError}</p>
          <a href="/admin/routines">
            <Button size="sm" variant="outline" className="mt-3">前往 Routines</Button>
          </a>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="border-[color-mix(in_srgb,var(--warning)_40%,transparent)]">
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center gap-2">
            生效狀態
            <Badge variant="outline">尚無執行端讀取</Badge>
          </CardTitle>
          <CardDescription>
            這兩個開關目前<strong>未實作</strong>（已停用）：站內 Worker 無法執行完整的 git／build 流程，自動開／修 PR 建議交由外部 Claude Cloud Routines 或 GitHub Actions 處理（見升級佇列 Q-057）。DB 欄位暫時保留以維持相容。
          </CardDescription>
        </CardHeader>
      </Card>

      {routines.length === 0 && (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">尚無 routine，沒有東西可以設定行為。</p>
            <a href="/admin/routines/new">
              <Button size="sm" className="mt-3">新增 routine</Button>
            </a>
          </CardContent>
        </Card>
      )}

      {routines.map((r) => {
        const fix = toBool(r.behavior_auto_fix_pr);
        const create = toBool(r.behavior_auto_create_pr);
        return (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                <span className="truncate">{r.name || r.id}</span>
                {fix && <Badge>auto-fix 開</Badge>}
                {create && <Badge>auto-create 開</Badge>}
                {!toBool(r.enabled) && <Badge variant="outline">routine 已停用</Badge>}
              </CardTitle>
              <CardDescription className="font-mono text-xs">{r.id} · {r.trigger_type}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label className="flex cursor-not-allowed items-center gap-3 text-sm text-muted-foreground">
                <Switch
                  checked={fix}
                  disabled
                  aria-label={`${r.name || r.id} auto-fix PR 開關（未實作）`}
                />
                <span>Auto-fix PR（未實作）</span>
              </label>
              <label className="flex cursor-not-allowed items-center gap-3 text-sm text-muted-foreground">
                <Switch
                  checked={create}
                  disabled
                  aria-label={`${r.name || r.id} auto-create PR 開關（未實作）`}
                />
                <span>Auto-create PR（未實作）</span>
              </label>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

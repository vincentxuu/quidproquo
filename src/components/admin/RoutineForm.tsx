// 排程任務的新增／編輯表單。列表頁的「手動設定」與詳情頁的「編輯」共用同一份欄位與送出邏輯。
// 排程在介面上用台北時間，送出前轉成 UTC cron（lib/agent/routine-schedule.ts）；模型、存放庫選「預設」「無」時送 null，DB 存 NULL。
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { parseCron } from "@/lib/agent/cron-schedule";
import { AGENT_DEFAULT_MODEL } from "@/lib/agent/default-model";
import {
  cronToSchedule,
  formatScheduleTime,
  ROUTINE_TZ_LABEL,
  scheduleToCron,
  WEEKDAY_LABELS,
} from "@/lib/agent/routine-schedule";

/** routines 表的一列（GET /api/admin/routines/:id 回傳的 routine）。 */
export interface RoutineRow {
  id: string;
  name: string;
  instructions?: string | null;
  trigger_type: string;
  cron?: string | null;
  repo?: string | null;
  model?: string | null;
  connectors?: string | null;
  enabled?: number | boolean;
  notification_enabled?: number | boolean;
  notification_channels?: string | null;
  behavior_auto_fix_pr?: number | boolean;
  behavior_auto_create_pr?: number | boolean;
}

type ScheduleMode = "daily" | "weekdays" | "weekly" | "custom";

export interface RoutineFormValues {
  name: string;
  instructions: string;
  /** `provider:model`；空字串＝預設（DB 存 NULL） */
  model: string;
  triggerType: string;
  scheduleMode: ScheduleMode;
  /** 台北時間 HH:MM */
  time: string;
  /** 台北時間的星期，0 = 週日 */
  weekday: number;
  /** 自訂 cron，UTC */
  customCron: string;
  /** 空字串＝無 */
  repo: string;
  connectors: string[];
  behaviorAutoFixPr: boolean;
  behaviorAutoCreatePr: boolean;
  notificationEnabled: boolean;
  /** 逗號分隔的 channel ID */
  notificationChannels: string;
}

interface CatalogModel {
  provider: string;
  model: string;
  displayName?: string;
  enabled?: boolean;
}

interface RepoOption {
  fullName: string;
  source?: string;
}

interface SkillEntry {
  name: string;
  description?: string;
}

export interface RoutineFormOptions {
  models: CatalogModel[];
  repos: RepoOption[];
  connectors: string[];
  skills: SkillEntry[];
  loaded: boolean;
}

// Select 的選項值不能是空字串，「預設模型」「無存放庫」用保留值代表。
const DEFAULT_MODEL_VALUE = "__default__";
const NO_REPO_VALUE = "__none__";

export const DEFAULT_MODEL_LABEL = `${AGENT_DEFAULT_MODEL.provider}:${AGENT_DEFAULT_MODEL.model}`;

// 連接器清單 API 沒有回應時的備用名單（沿用原本新增頁的清單）。
const FALLBACK_CONNECTORS = [
  "Exa",
  "Figma",
  "firecrawl",
  "Google Drive",
  "groundlane",
  "linkup",
  "Notion",
  "Tavily",
  "visualize",
];

const SERVER_ERRORS: Record<string, string> = {
  "invalid cron expression (5 fields, UTC)": "cron 格式不正確：需要 5 個欄位，以 UTC 計算。",
  "name required": "請填寫名稱。",
  "not found": "找不到這個排程任務，可能已被刪除。",
};

function toBool(v: number | boolean | undefined): boolean {
  return v === true || v === 1;
}

function parseStringList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x: unknown): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function emptyRoutineForm(): RoutineFormValues {
  return {
    name: "",
    instructions: "",
    model: "",
    triggerType: "schedule",
    scheduleMode: "daily",
    time: "09:00",
    weekday: 1,
    customCron: "",
    repo: "",
    connectors: [],
    behaviorAutoFixPr: false,
    behaviorAutoCreatePr: false,
    notificationEnabled: false,
    notificationChannels: "",
  };
}

export function routineToForm(r: RoutineRow): RoutineFormValues {
  const schedule = cronToSchedule(r.cron);
  const triggerType = r.trigger_type || "schedule";
  return {
    ...emptyRoutineForm(),
    name: r.name ?? "",
    instructions: r.instructions ?? "",
    model: r.model ?? "",
    triggerType,
    // 不是常見形式的 cron（或排程任務還沒設 cron）放進自訂欄位，原樣保留。
    scheduleMode: schedule ? schedule.kind : r.cron || triggerType === "schedule" ? "custom" : "daily",
    time: schedule ? formatScheduleTime(schedule) : "09:00",
    weekday: schedule?.weekday ?? 1,
    customCron: schedule ? "" : (r.cron ?? ""),
    repo: r.repo ?? "",
    connectors: parseStringList(r.connectors),
    behaviorAutoFixPr: toBool(r.behavior_auto_fix_pr),
    behaviorAutoCreatePr: toBool(r.behavior_auto_create_pr),
    notificationEnabled: toBool(r.notification_enabled),
    notificationChannels: parseStringList(r.notification_channels).join(", "),
  };
}

function parseTime(time: string): { hour: number; minute: number } | null {
  const m = /^(\d{2}):(\d{2})$/.exec(time);
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  return hour < 24 && minute < 60 ? { hour, minute } : null;
}

/** 目前排程對應的 UTC cron；欄位不完整時回 null。 */
function scheduleCron(v: RoutineFormValues): string | null {
  if (v.scheduleMode === "custom") return v.customCron.trim() || null;
  const t = parseTime(v.time);
  return t ? scheduleToCron({ kind: v.scheduleMode, hour: t.hour, minute: t.minute, weekday: v.weekday }) : null;
}

/** 表單值轉成 POST／PUT /api/admin/routines 的 body；有欄位不合法時回 error。 */
export function formToPayload(v: RoutineFormValues): { payload?: Record<string, unknown>; error?: string } {
  const name = v.name.trim();
  if (!name) return { error: "請填寫名稱。" };
  let cron: string | null = null;
  if (v.triggerType === "schedule") {
    if (v.scheduleMode === "custom") {
      cron = v.customCron.trim() || null;
      if (cron && !parseCron(cron)) return { error: "cron 格式不正確：需要 5 個欄位，以 UTC 計算。" };
    } else {
      cron = scheduleCron(v);
      if (!cron) return { error: "請選擇執行時間。" };
    }
  }
  return {
    payload: {
      name,
      instructions: v.instructions,
      model: v.model || null,
      trigger_type: v.triggerType,
      cron,
      repo: v.repo || null,
      connectors: v.connectors,
      behavior_auto_fix_pr: v.behaviorAutoFixPr,
      behavior_auto_create_pr: v.behaviorAutoCreatePr,
      notification_enabled: v.notificationEnabled,
      notification_channels: v.notificationChannels
        .split(/[,，\s]+/)
        .map((s) => s.trim())
        .filter(Boolean),
    },
  };
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** 表單選項：模型清單（後台模型設定的 catalog）、存放庫、連接器、skill。`active` 第一次為真時才載入。 */
export function useRoutineFormOptions(active: boolean): RoutineFormOptions {
  const [options, setOptions] = useState<RoutineFormOptions>({
    models: [],
    repos: [],
    connectors: [],
    skills: [],
    loaded: false,
  });
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    (async () => {
      const [models, repos, registry, skills] = await Promise.all([
        getJson<{ catalog?: { models?: CatalogModel[] } }>("/api/admin/settings/models"),
        getJson<{ repos?: RepoOption[] }>("/api/admin/repos"),
        getJson<{ providers?: { providerId: string }[] }>("/api/admin/settings/models/registry"),
        getJson<{ skills?: SkillEntry[] }>("/api/admin/settings/extensions/skills"),
      ]);
      const providerIds = (registry?.providers ?? []).map((p) => p.providerId);
      setOptions({
        models: (models?.catalog?.models ?? []).filter((m) => m?.provider && m?.model && m.enabled !== false),
        repos: repos?.repos ?? [],
        connectors: providerIds.length ? providerIds : FALLBACK_CONNECTORS,
        skills: skills?.skills ?? [],
        loaded: true,
      });
    })();
  }, [active]);

  return options;
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function RoutineFormFields({
  values,
  onChange,
  options,
  idPrefix = "routine",
}: {
  values: RoutineFormValues;
  onChange: (patch: Partial<RoutineFormValues>) => void;
  options: RoutineFormOptions;
  idPrefix?: string;
}) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState("");
  const id = (name: string) => `${idPrefix}-${name}`;

  const providers = [...new Set(options.models.map((m) => m.provider))].sort();
  const modelKnown = !values.model || options.models.some((m) => `${m.provider}:${m.model}` === values.model);
  const repoNames = options.repos.map((r) => r.fullName);
  const repoKnown = !values.repo || repoNames.includes(values.repo);
  const addableConnectors = options.connectors.filter((c) => !values.connectors.includes(c));
  const previewCron = values.scheduleMode === "custom" ? null : scheduleCron(values);

  const loadSkill = () => {
    if (!selectedSkill) return;
    const tmpl = `git pull origin main\n讀 .agents/skills/${selectedSkill}/SKILL.md，依照步驟執行。`;
    onChange({ instructions: values.instructions ? `${values.instructions}\n\n${tmpl}` : tmpl });
  };

  const changeScheduleMode = (mode: ScheduleMode) => {
    // 切到自訂時帶入目前排程換算出的 UTC cron，方便在它上面改。
    if (mode === "custom" && !values.customCron.trim()) {
      onChange({ scheduleMode: mode, customCron: scheduleCron(values) ?? "" });
    } else {
      onChange({ scheduleMode: mode });
    }
  };

  return (
    <div className="space-y-5">
      <Field label="名稱" htmlFor={id("name")}>
        <Input
          id={id("name")}
          value={values.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="每日簡報"
          required
        />
      </Field>

      <Field label="指示" htmlFor={id("instructions")}>
        <Textarea
          id={id("instructions")}
          value={values.instructions}
          onChange={(e) => onChange({ instructions: e.target.value })}
          rows={6}
          placeholder="提供您希望此任務如何進行的指示"
          className="max-h-[40vh] min-h-32"
        />
        {options.skills.length > 0 && (
          <div className="flex gap-2">
            <Select value={selectedSkill} onValueChange={setSelectedSkill}>
              <SelectTrigger size="sm" className="min-w-0 flex-1" aria-label="選擇要帶入的 skill">
                <SelectValue placeholder="從 skill 帶入指示" />
              </SelectTrigger>
              <SelectContent>
                {options.skills.map((s) => (
                  <SelectItem key={s.name} value={s.name}>
                    {s.name}
                    {s.description ? ` — ${s.description.slice(0, 40)}` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" variant="outline" size="sm" onClick={loadSkill} disabled={!selectedSkill}>
              帶入
            </Button>
          </div>
        )}
      </Field>

      <Field label="模型" htmlFor={id("model")} hint="預設不指定模型，由系統預設模型執行，失敗時依備援路由改用其他模型。">
        <Select
          value={values.model || DEFAULT_MODEL_VALUE}
          onValueChange={(v) => onChange({ model: v === DEFAULT_MODEL_VALUE ? "" : v })}
        >
          <SelectTrigger id={id("model")} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-72">
            <SelectItem value={DEFAULT_MODEL_VALUE}>預設 · {DEFAULT_MODEL_LABEL}</SelectItem>
            {!modelKnown && <SelectItem value={values.model}>{values.model}（不在模型清單）</SelectItem>}
            {providers.map((provider) => (
              <SelectGroup key={provider}>
                <SelectLabel>{provider}</SelectLabel>
                {options.models
                  .filter((m) => m.provider === provider)
                  .map((m) => (
                    <SelectItem key={`${m.provider}:${m.model}`} value={`${m.provider}:${m.model}`}>
                      {m.displayName || m.model}
                    </SelectItem>
                  ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <div className="space-y-1.5">
        <span className="text-sm font-medium text-foreground">觸發方式</span>
        <div className="flex flex-wrap gap-2">
          <Select value={values.triggerType} onValueChange={(v) => onChange({ triggerType: v })}>
            <SelectTrigger className="w-36" aria-label="觸發方式">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="schedule">排程</SelectItem>
              <SelectItem value="api">API</SelectItem>
              <SelectItem value="github" disabled={values.triggerType !== "github"}>
                GitHub 事件
              </SelectItem>
            </SelectContent>
          </Select>
          {values.triggerType === "schedule" && (
            <>
              <Select value={values.scheduleMode} onValueChange={(v) => changeScheduleMode(v as ScheduleMode)}>
                <SelectTrigger className="w-36" aria-label="頻率">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">每天</SelectItem>
                  <SelectItem value="weekdays">平日（週一至週五）</SelectItem>
                  <SelectItem value="weekly">每週</SelectItem>
                  <SelectItem value="custom">自訂 cron</SelectItem>
                </SelectContent>
              </Select>
              {values.scheduleMode === "weekly" && (
                <Select value={String(values.weekday)} onValueChange={(v) => onChange({ weekday: Number(v) })}>
                  <SelectTrigger className="w-24" aria-label="星期">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {WEEKDAY_LABELS.map((label, i) => (
                      <SelectItem key={label} value={String(i)}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              {values.scheduleMode !== "custom" && (
                <Input
                  type="time"
                  aria-label="時間（台北時間）"
                  value={values.time}
                  onChange={(e) => onChange({ time: e.target.value })}
                  className="w-32"
                  required
                />
              )}
            </>
          )}
        </div>
        {values.triggerType === "schedule" &&
          (values.scheduleMode === "custom" ? (
            <>
              <Input
                aria-label="自訂 cron（UTC）"
                value={values.customCron}
                onChange={(e) => onChange({ customCron: e.target.value })}
                placeholder="0 1 * * *"
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground">
                自訂 cron 以 <strong>UTC</strong> 計算（台北時間減 8 小時），例如 <code>0 1 * * *</code> 是台北時間每天
                09:00。留空則不排程。
              </p>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              時間為{ROUTINE_TZ_LABEL}。
              {previewCron && (
                <>
                  {" "}
                  儲存為 UTC cron <code>{previewCron}</code>。
                </>
              )}
            </p>
          ))}
        {values.triggerType === "api" && (
          <p className="text-xs text-muted-foreground">由外部程式呼叫 fire API 觸發，不排程。</p>
        )}
      </div>

      <Field label="存放庫" htmlFor={id("repo")}>
        <Select value={values.repo || NO_REPO_VALUE} onValueChange={(v) => onChange({ repo: v === NO_REPO_VALUE ? "" : v })}>
          <SelectTrigger id={id("repo")} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-72">
            <SelectItem value={NO_REPO_VALUE}>無</SelectItem>
            {!repoKnown && <SelectItem value={values.repo}>{values.repo}</SelectItem>}
            {repoNames.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
        <CollapsibleTrigger asChild>
          <Button type="button" variant="ghost" size="sm" className="-ml-2 gap-1 text-muted-foreground">
            <ChevronRight className={`size-4 transition-transform ${advancedOpen ? "rotate-90" : ""}`} />
            進階設定
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">
          <Tabs defaultValue="connectors">
            <TabsList>
              <TabsTrigger value="connectors">連接器</TabsTrigger>
              <TabsTrigger value="behavior">行為</TabsTrigger>
              <TabsTrigger value="notification">通知</TabsTrigger>
            </TabsList>

            <TabsContent value="connectors" className="space-y-2 pt-2">
              {values.connectors.length === 0 ? (
                <p className="text-sm text-muted-foreground">未使用任何連接器。</p>
              ) : (
                <ul className="divide-y divide-border rounded-md border border-border">
                  {values.connectors.map((c) => (
                    <li key={c} className="flex items-center justify-between gap-2 px-3 py-1.5 text-sm">
                      <span className="truncate">{c}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`移除 ${c}`}
                        onClick={() => onChange({ connectors: values.connectors.filter((x) => x !== c) })}
                      >
                        <X />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              {addableConnectors.length > 0 && (
                <Select value="" onValueChange={(v) => onChange({ connectors: [...values.connectors, v] })}>
                  <SelectTrigger size="sm" className="w-48" aria-label="新增連接器">
                    <SelectValue placeholder="新增連接器" />
                  </SelectTrigger>
                  <SelectContent>
                    {addableConnectors.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              <p className="rounded-md bg-[var(--warning-bg)] px-3 py-2 text-xs text-warning">
                執行期間可以不經確認使用這些連接器的所有工具，包含寫入。
              </p>
            </TabsContent>

            <TabsContent value="behavior" className="space-y-3 pt-2">
              <label className="flex cursor-not-allowed items-center gap-3 text-sm text-muted-foreground">
                <Switch
                  checked={values.behaviorAutoFixPr}
                  disabled
                  aria-label="Auto-fix PR（未實作）"
                />
                <span>Auto-fix PR（未實作）</span>
              </label>
              <label className="flex cursor-not-allowed items-center gap-3 text-sm text-muted-foreground">
                <Switch
                  checked={values.behaviorAutoCreatePr}
                  disabled
                  aria-label="Auto-create PR（未實作）"
                />
                <span>Auto-create PR（未實作）</span>
              </label>
              <p className="text-xs text-muted-foreground">此功能目前未實作（已停用）；自動開／修 PR 建議改用 Claude Cloud Routines 或 GitHub Actions（見升級佇列 Q-057）。</p>
            </TabsContent>

            <TabsContent value="notification" className="space-y-3 pt-2">
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <Switch
                  checked={values.notificationEnabled}
                  onCheckedChange={(v) => onChange({ notificationEnabled: v })}
                />
                <span>執行失敗或需要處理時通知</span>
              </label>
              <Field
                label="通知 channel"
                htmlFor={id("channels")}
                hint="以逗號分隔，例如 global-discord、global-ntfy。"
              >
                <Input
                  id={id("channels")}
                  value={values.notificationChannels}
                  onChange={(e) => onChange({ notificationChannels: e.target.value })}
                  placeholder="global-discord, global-ntfy"
                  disabled={!values.notificationEnabled}
                />
              </Field>
            </TabsContent>
          </Tabs>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export function RoutineFormDialog({
  open,
  onOpenChange,
  mode,
  routine,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  /** 編輯時的目前設定 */
  routine?: RoutineRow | null;
  onSaved: (routine: RoutineRow) => void;
}) {
  const options = useRoutineFormOptions(open);
  const [values, setValues] = useState<RoutineFormValues>(emptyRoutineForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const seeded = useRef(false);

  // 每次開啟都從目前設定重新填一次，取消後再開不會留著沒存的修改。
  useEffect(() => {
    if (!open) return;
    setValues(mode === "edit" && routine ? routineToForm(routine) : emptyRoutineForm());
    setError("");
    setSubmitting(false);
    seeded.current = false;
  }, [open, mode, routine]);

  // 新增時沿用原本新增頁的預設：勾選全部連接器、存放庫用預設的那一個。
  useEffect(() => {
    if (!open || mode !== "create" || !options.loaded || seeded.current) return;
    seeded.current = true;
    const defaultRepo = options.repos.find((r) => r.source === "default")?.fullName ?? "";
    setValues((v) => ({
      ...v,
      connectors: v.connectors.length ? v.connectors : options.connectors,
      repo: v.repo || defaultRepo,
    }));
  }, [open, mode, options]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const { payload, error: invalid } = formToPayload(values);
    if (!payload) {
      setError(invalid ?? "欄位不完整。");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(
        mode === "edit" && routine ? `/api/admin/routines/${encodeURIComponent(routine.id)}` : "/api/admin/routines",
        {
          method: mode === "edit" ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json().catch(() => ({}))) as { routine?: RoutineRow; error?: string };
      if (!res.ok || !data.routine) {
        setError((data.error && SERVER_ERRORS[data.error]) || data.error || `儲存失敗（HTTP ${res.status}）。`);
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
      onSaved(data.routine);
      onOpenChange(false);
    } catch {
      setError("網路錯誤，請稍後再試。");
      setSubmitting(false);
    }
  };

  const isEdit = mode === "edit";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
          <DialogHeader>
            <DialogTitle>{isEdit ? "編輯排程任務" : "新排程任務"}</DialogTitle>
            <DialogDescription>
              {isEdit ? "修改後按「儲存變更」，下一次執行起生效。" : "依排程或 API 呼叫自動執行的任務。"}
            </DialogDescription>
          </DialogHeader>

          <RoutineFormFields
            values={values}
            onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
            options={options}
            idPrefix={isEdit ? "routine-edit" : "routine-new"}
          />

          {error && (
            <p
              role="alert"
              className="rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
              取消
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? (isEdit ? "儲存中…" : "建立中…") : isEdit ? "儲存變更" : "建立"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

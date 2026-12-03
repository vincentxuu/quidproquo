// 設計頁（/design/）的 admin/RoutineForm 範例：用固定選項渲染表單欄位，不打 API。
import { useState } from 'react';
import { emptyRoutineForm, RoutineFormFields, type RoutineFormOptions, type RoutineFormValues } from '@/components/admin/RoutineForm';

const OPTIONS: RoutineFormOptions = {
  models: [
    { provider: 'gemini', model: 'gemini-3.8-flash', displayName: 'Gemini 3.8 Flash' },
    { provider: 'openai', model: 'gpt-4.1-mini', displayName: 'GPT-4.1 Mini' },
  ],
  repos: [{ fullName: 'vincentxuu/quidproquo', source: 'default' }],
  connectors: ['Exa', 'Notion', 'Tavily'],
  skills: [],
  loaded: true,
};

export default function RoutineFormDemo() {
  const [values, setValues] = useState<RoutineFormValues>({
    ...emptyRoutineForm(),
    name: '每日簡報',
    repo: 'vincentxuu/quidproquo',
    connectors: ['Exa', 'Notion'],
  });
  return (
    <RoutineFormFields
      values={values}
      onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
      options={OPTIONS}
      idPrefix="ds-routine"
    />
  );
}

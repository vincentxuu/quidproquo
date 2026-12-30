import test from 'node:test';
import assert from 'node:assert/strict';
import { affectsRag, affectsUi } from './ui-change-scope.mjs';

test('shared and runtime-created controls require UI validation', () => {
  for (const path of ['src/components/Chat/CloudChatHistory.tsx', 'src/lib/personalProgress.ts', 'src/styles/chat.css', 'src/i18n/chat.ts', 'src/hooks/useVocabularyAudio.ts', 'src/lib/english-speaking.ts', 'src/lib/english-speaking-clips.ts', 'src/plugins/remarkDiagram.ts', 'playwright.personal.config.ts', 'src/pages/en/interview.astro', 'public/fonts/example.woff2', 'pnpm-lock.yaml', '.github/workflows/quality.yml', 'scripts/ui-change-scope.mjs']) assert.equal(affectsUi(path), true, path);
});
test('content, API-only, and uncovered admin UI changes skip public visual suite', () => {
  for (const path of ['src/content/posts/ai/example.md', 'src/pages/api/personal/progress.ts', 'docs/example.md', 'src/components/admin/ProviderManagement.tsx', 'src/pages/admin/settings/site/agent-lab.astro']) assert.equal(affectsUi(path), false, path);
});
test('renamed UI sources remain covered as additions or deletions', () => {
  assert.equal(affectsUi('src/components/Old.tsx'), true);
  assert.equal(affectsUi('src/layouts/New.astro'), true);
});
test('affectsRag matches retrieval, conversation, chat API, and evals', () => {
  for (const path of ['src/lib/retrieval/model.ts', 'src/lib/conversation/pipeline.ts', 'src/lib/agent-runtime/index.ts', 'src/pages/api/chat.ts', 'evals/rag/config.yaml', '.github/workflows/quality.yml']) assert.equal(affectsRag(path), true, path);
  for (const path of ['src/components/Chat/ChatWidget.tsx', 'src/components/admin/ProviderManagement.tsx', 'src/content/posts/ai/example.md', 'docs/example.md']) assert.equal(affectsRag(path), false, path);
});

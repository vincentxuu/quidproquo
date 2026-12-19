export const SUGGESTIONS_PER_PAGE = 4
export const SECTION_ACTIVATION_OFFSET = 180
export const SECTION_TITLE_MAX_LENGTH = 28

const IGNORED_SECTION_HEADINGS = /^(tl;?dr|參考資料|references?|更新紀錄|changelog|update log|延伸閱讀|further reading|目錄|table of contents|toc)$/i

/** Clean an article heading for use inside a suggested question chip. */
export function cleanSectionHeading(raw: string): string | null {
  const cleaned = raw.replace(/^\s*#+\s*/, '').replace(/\s*#+\s*$/, '').replace(/\s+/g, ' ').trim()
  if (!cleaned || IGNORED_SECTION_HEADINGS.test(cleaned)) return null
  if (cleaned.length <= SECTION_TITLE_MAX_LENGTH) return cleaned
  return `${cleaned.slice(0, SECTION_TITLE_MAX_LENGTH).trimEnd()}…`
}

/** Pick the last content heading that has scrolled past the reading threshold. */
export function pickActiveSection(
  headings: readonly { text: string; top: number }[],
  activationOffset = SECTION_ACTIVATION_OFFSET,
): string | undefined {
  let active: string | undefined
  for (const heading of headings) {
    if (heading.top > activationOffset) break
    const cleaned = cleanSectionHeading(heading.text)
    if (cleaned) active = cleaned
  }
  return active
}

// 在文章頁：前幾題問眼前這篇，剩下的格子留給全站題；「換題目」只輪替全站那幾格。
// 沒有文章題時與原本行為相同（四格全是全站題）。
export function buildVisibleSuggestions(pageQuestions: readonly string[], sitePool: readonly string[], page: number): string[] {
  const fromPage = pageQuestions.slice(0, SUGGESTIONS_PER_PAGE - 1)
  const siteSlots = SUGGESTIONS_PER_PAGE - fromPage.length
  if (sitePool.length === 0) return [...fromPage]
  const fromSite = Array.from({ length: siteSlots }, (_, index) => sitePool[(page * siteSlots + index) % sitePool.length])
  return [...fromPage, ...fromSite]
}

import { describe, expect, it } from 'vitest'
import { buildVisibleSuggestions, cleanSectionHeading, pickActiveSection } from './suggestions'

const pool = ['s0', 's1', 's2', 's3', 's4', 's5']

describe('buildVisibleSuggestions', () => {
  it('fills all four slots from the site pool when there is no post', () => {
    expect(buildVisibleSuggestions([], pool, 0)).toEqual(['s0', 's1', 's2', 's3'])
    expect(buildVisibleSuggestions([], pool, 1)).toEqual(['s4', 's5', 's0', 's1'])
  })

  it('puts post questions first and keeps one site-wide slot', () => {
    expect(buildVisibleSuggestions(['p0', 'p1', 'p2'], pool, 0)).toEqual(['p0', 'p1', 'p2', 's0'])
  })

  it('shuffles only the site-wide slot', () => {
    expect(buildVisibleSuggestions(['p0', 'p1', 'p2'], pool, 1)).toEqual(['p0', 'p1', 'p2', 's1'])
    expect(buildVisibleSuggestions(['p0', 'p1', 'p2'], pool, 6)).toEqual(['p0', 'p1', 'p2', 's0'])
  })

  it('never lets post questions crowd out the site-wide slot', () => {
    expect(buildVisibleSuggestions(['p0', 'p1', 'p2', 'p3', 'p4'], pool, 0)).toEqual(['p0', 'p1', 'p2', 's0'])
  })
})

describe('section-aware suggestions helpers', () => {
  it('filters meta headings and strips anchor noise', () => {
    expect(cleanSectionHeading('TL;DR')).toBeNull()
    expect(cleanSectionHeading('參考資料')).toBeNull()
    expect(cleanSectionHeading('References')).toBeNull()
    expect(cleanSectionHeading('更新紀錄')).toBeNull()
    expect(cleanSectionHeading('  1.  API 設計  #  ')).toBe('1. API 設計')
  })

  it('truncates long section headings', () => {
    const long = '這是一個非常非常非常非常非常非常非常非常非常非常非常非常長的章節標題'
    const cleaned = cleanSectionHeading(long)
    expect(cleaned?.endsWith('…')).toBe(true)
    expect(cleaned!.length).toBeLessThanOrEqual(29)
  })

  it('returns undefined before the first content heading and picks the latest heading passed', () => {
    const headings = [
      { text: '1. 情境與問題', top: 320 },
      { text: '2. 資料流程', top: 820 },
      { text: '參考資料', top: 1400 },
    ]
    expect(pickActiveSection(headings)).toBeUndefined()
    expect(pickActiveSection([{ text: '1. 情境與問題', top: 120 }, { text: '2. 資料流程', top: 520 }])).toBe('1. 情境與問題')
    expect(pickActiveSection([
      { text: '1. 情境與問題', top: -400 },
      { text: '2. 資料流程', top: 80 },
      { text: '參考資料', top: 160 },
    ])).toBe('2. 資料流程')
  })
})

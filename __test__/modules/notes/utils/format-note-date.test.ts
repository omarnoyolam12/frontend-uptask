import { afterEach, describe, expect, it, vi } from 'vitest'

import {
    formatNoteDate,
    getAuthorInitials,
} from '@/modules/notes/utils/format-note-date'

describe('formatNoteDate', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('formats today dates with "Hoy •"', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-09T15:00:00'))

        const formatted = formatNoteDate(new Date('2026-12-09T10:30:00'))
        expect(formatted).toMatch(/^Hoy • /)
    })

    it('formats yesterday dates with "Ayer •"', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-09T15:00:00'))

        const formatted = formatNoteDate(new Date('2026-12-08T18:15:00'))
        expect(formatted).toMatch(/^Ayer • /)
    })

    it('formats older dates in same year without year', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-09T15:00:00'))

        const formatted = formatNoteDate(new Date('2026-05-15T12:00:00'))
        expect(formatted).toMatch(/15/)
        expect(formatted.toLowerCase()).toMatch(/may/)
        expect(formatted).not.toMatch(/2026/)
    })

    it('includes year when date is from a different year', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-09T15:00:00'))

        const formatted = formatNoteDate(new Date('2025-05-15T12:00:00'))
        expect(formatted).toMatch(/2025/)
    })

    it('returns empty string for invalid dates', () => {
        expect(formatNoteDate('not-a-date')).toBe('')
    })
})

describe('getAuthorInitials', () => {
    it('returns first and last initials for full names', () => {
        expect(getAuthorInitials('Camila Vega')).toBe('CV')
        expect(getAuthorInitials('Marco Antonio Silva')).toBe('MS')
    })

    it('returns first two characters for single-word names', () => {
        expect(getAuthorInitials('Omar')).toBe('OM')
    })

    it('returns "?" when name is empty or undefined', () => {
        expect(getAuthorInitials()).toBe('?')
        expect(getAuthorInitials('')).toBe('?')
    })
})

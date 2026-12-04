import { describe, expect, it } from 'vitest'

import { formatShortDate } from '@/modules/projects/utils/format-short-date'

describe('formatShortDate', () => {
    it('formats a valid date string in es-ES short format', () => {
        const formatted = formatShortDate('2026-05-15T12:00:00Z')
        expect(formatted).toMatch(/15/)
        expect(formatted.toLowerCase()).toMatch(/may/)
    })

    it('includes year when includeYear option is true', () => {
        const formatted = formatShortDate(new Date('2026-05-15T12:00:00Z'), {
            includeYear: true,
        })
        expect(formatted).toMatch(/2026/)
    })

    it('returns empty string for invalid dates', () => {
        expect(formatShortDate('invalid-date')).toBe('')
    })
})

import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn', () => {
    it('merges class names and resolves conflicting Tailwind classes', () => {
        const isDisabled = false
        expect(cn('px-4 py-2', 'px-6', isDisabled && 'opacity-50')).toBe(
            'py-2 px-6'
        )
    })
})

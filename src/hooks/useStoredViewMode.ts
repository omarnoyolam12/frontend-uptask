import { useCallback, useState } from 'react'

/**
 * Persists a view mode selection in localStorage and falls back to defaultValue
 * when storage is unavailable or contains an unexpected value.
 */
export const useStoredViewMode = <T extends string>(
    storageKey: string,
    validValues: readonly T[],
    defaultValue: T
) => {
    const [viewMode, setViewModeState] = useState<T>(() => {
        try {
            const stored = window.localStorage.getItem(storageKey)
            if (stored && (validValues as readonly string[]).includes(stored)) {
                return stored as T
            }
        } catch {
            // Ignore storage access errors (e.g. private browsing restrictions)
        }
        return defaultValue
    })

    const setViewMode = useCallback(
        (nextValue: T) => {
            setViewModeState(nextValue)
            try {
                window.localStorage.setItem(storageKey, nextValue)
            } catch {
                // Ignore storage write errors
            }
        },
        [storageKey]
    )

    return [viewMode, setViewMode] as const
}

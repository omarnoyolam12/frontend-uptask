import { describe, expect, it } from 'vitest'

import {
    calculateTaskProgress,
    filterTasks,
    groupTasksByStatus,
    isTaskStatus,
} from '@/modules/task/utils'
import type { Task } from '@/modules/task/interfaces/task.interface'

const makeTask = (overrides: Partial<Task> = {}): Task => ({
    id: 'task-1',
    name: 'Tarea de prueba',
    description: 'Descripción de prueba',
    status: 'pending',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
    ...overrides,
})

describe('task-board.helper', () => {
    it('groups tasks into all five TaskStatus columns', () => {
        const tasks = [
            makeTask({ id: '1', status: 'pending' }),
            makeTask({ id: '2', status: 'in_progress' }),
            makeTask({ id: '3', status: 'completed' }),
            makeTask({ id: '4', status: 'completed' }),
        ]

        const grouped = groupTasksByStatus(tasks)

        expect(grouped.pending).toHaveLength(1)
        expect(grouped.on_hold).toHaveLength(0)
        expect(grouped.in_progress).toHaveLength(1)
        expect(grouped.in_review).toHaveLength(0)
        expect(grouped.completed).toHaveLength(2)
    })

    it('calculates completed / total and rounded percentage', () => {
        expect(calculateTaskProgress([])).toEqual({
            completed: 0,
            total: 0,
            percentage: 0,
        })

        const tasks = [
            makeTask({ id: '1', status: 'completed' }),
            makeTask({ id: '2', status: 'in_progress' }),
            makeTask({ id: '3', status: 'completed' }),
        ]

        expect(calculateTaskProgress(tasks)).toEqual({
            completed: 2,
            total: 3,
            percentage: 67,
        })
    })

    it('filters tasks by search query and status', () => {
        const tasks = [
            makeTask({
                id: '1',
                name: 'Diseñar API',
                description: 'Endpoints REST',
                status: 'pending',
            }),
            makeTask({
                id: '2',
                name: 'Configurar CI',
                description: 'GitHub Actions para API',
                status: 'completed',
            }),
        ]

        expect(filterTasks(tasks, { search: 'api' })).toHaveLength(2)
        expect(
            filterTasks(tasks, { search: 'api', status: 'completed' })
        ).toEqual([tasks[1]])
        expect(filterTasks(tasks, { search: 'inexistente' })).toHaveLength(0)
    })

    it('validates TaskStatus values', () => {
        expect(isTaskStatus('in_review')).toBe(true)
        expect(isTaskStatus('unknown')).toBe(false)
    })
})

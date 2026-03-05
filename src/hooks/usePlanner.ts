import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../lib/axios'

export interface WeeklySummary {
    total_hours_last_7_days: number
    avg_hours_daily: number
    current_streak: number
    weekly_history: Array<{ date: string; hours: number }>
}

export function usePlanner() {
    const queryClient = useQueryClient()

    const summary = useQuery<WeeklySummary>({
        queryKey: ['planner-summary'],
        queryFn: async () => {
            const response = await api.get('/planner/summary')
            return response.data
        }
    })

    const logHours = useMutation({
        mutationFn: async (data: { hours: number; subject_tag?: string; date: string }) => {
            return api.post('/planner/log', data)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['planner-summary'] })
        }
    })

    return { summary, logHours }
}

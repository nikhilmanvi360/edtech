import { useQuery } from '@tanstack/react-query'
import api from '../lib/axios'

export interface LeaderboardEntry {
    name: string
    score: number
}

export function useLeaderboard() {
    return useQuery<LeaderboardEntry[]>({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const response = await api.get('/leaderboard/')
            return response.data
        }
    })
}

import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
})

api.interceptors.request.use((config) => {
    const raw = localStorage.getItem('edupredict-auth')
    if (raw) {
        try {
            const state = JSON.parse(raw)
            if (state?.state?.accessToken) {
                config.headers['Authorization'] = `Bearer ${state.state.accessToken}`
            }
        } catch {
            // ignore
        }
    }
    return config
})

export default api

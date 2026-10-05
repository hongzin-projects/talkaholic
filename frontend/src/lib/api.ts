import { router } from '@/main'
import axios, { AxiosError } from 'axios'

export const api = axios.create({
    baseURL: "http://localhost:8080",
    withCredentials: true,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    withXSRFToken: true
})

api.interceptors.response.use(
    response => response,
    (error: AxiosError) => {
        if (error.status === 401 && !error.config?.url?.includes('/api/auth/me')) {
            router.navigate({
                to: "/login",
                search: { redirect: window.location.pathname + window.location.search }
            })
        }
        return Promise.reject(error)
    }
)
import { router } from "@/main"
import { api } from "./api"

export interface User {
    id: string,
    displayName: string,
    email: string,
    avatarUrl: string | null,
}

export async function fetchCurrentUser() {
    const response = await api.get<User>("/api/auth/me")
    return response.data
}

export async function handleLogout() {
    await api.post("/api/auth/logout")
    await router.invalidate()
}

export function getLoginUrl(redirect: string) {
    return `http://localhost:8080/oauth2/authorization/google?redirect_uri=${encodeURIComponent(redirect)}`
}
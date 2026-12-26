import { getLoginUrl } from "@/lib/auth"

export function LoginPage({ redirect }: { redirect: string }) {
  const loginUrl = getLoginUrl(redirect)

  return (
    <></>
  )
}

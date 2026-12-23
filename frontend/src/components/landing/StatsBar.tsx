import { MessageCircle, Users, Zap } from "lucide-react"

const stats = [
  {
    icon: MessageCircle,
    value: "10K+",
    label: "Messages sent",
  },
  {
    icon: Users,
    value: "500+",
    label: "Active users",
  },
  {
    icon: Zap,
    value: "<100ms",
    label: "Avg. latency",
  },
]

export function StatsBar() {
  return (
    <section className="border-y border-border/40 bg-muted/30">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1.5"
          >
            <stat.icon className="size-5 text-primary" />
            <span className="text-2xl font-bold tracking-tight">
              {stat.value}
            </span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

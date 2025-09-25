import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  percent: string
  color?: "green" | "yellow" | "red" | "blue"
}

const colorMap = {
  green: "bg-green-100 text-green-700",
  yellow: "bg-yellow-100 text-yellow-700",
  red: "bg-red-100 text-red-700",
  blue: "bg-blue-100 text-blue-700",
}

export default function StatCard({ title, value, percent, color = "blue" }: StatCardProps) {
  return (
    <Card className="shadow-sm rounded-xl">
      <CardContent className="p-4 flex flex-col">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div className="mt-2 flex items-end justify-between">
          <p className="text-2xl font-bold">{value}</p>
          <span
            className={cn(
              "px-2 py-1 text-xs font-medium rounded-lg",
              colorMap[color]
            )}
          >
            {percent}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

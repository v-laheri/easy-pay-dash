import { Card, CardContent } from "@/components/ui/card"

interface ShortcutCardProps {
  title: string
  subtitle?: string
}

export default function ShortcutCard({ title, subtitle }: ShortcutCardProps) {
  return (
    <Card className="min-w-[200px] shadow-sm rounded-xl hover:shadow-md transition cursor-pointer">
      <CardContent className="p-4 flex flex-col space-y-1">
        <h4 className="text-sm font-semibold">{title}</h4>
        {subtitle && (
          <p className="text-xs text-gray-500">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  )
}

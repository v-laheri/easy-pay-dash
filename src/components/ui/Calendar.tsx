import { Card, CardContent } from "@/components/ui/card"

export default function Calendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <Card className="shadow-sm rounded-xl">
      <CardContent className="p-4">
        <h3 className="font-semibold mb-4">Company Calendar</h3>
        <div className="grid grid-cols-7 gap-2 text-center">
          {days.map((day) => (
            <div
              key={day}
              className={`p-2 rounded-lg text-sm ${
                day === 20 ? "bg-red-500 text-white font-bold" : "hover:bg-gray-100"
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

import { Card, CardContent } from "@/components/ui/card"

const tasks = [
  { title: "Katanax Web revamp", location: "Spotify, Singapore", time: "2 days ago" },
  { title: "Costume Sales Dashboard", location: "Design team", time: "6 hours ago" },
  { title: "ESS Dashboard design", location: "San Francisco, CA", time: "2 days ago" },
  { title: "Mobile Usage Policy", location: "New York, US", time: "2 days ago" },
]

export default function TaskList() {
  return (
    <Card className="shadow-sm rounded-xl">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Task List</h3>
          <button className="text-sm text-blue-600 hover:underline">View all</button>
        </div>
        <div className="space-y-3">
          {tasks.map((t, i) => (
            <div key={i} className="p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
              <p className="text-sm font-medium">{t.title}</p>
              <p className="text-xs text-gray-500">{t.location} • {t.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

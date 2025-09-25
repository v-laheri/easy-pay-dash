import { Card, CardContent } from "@/components/ui/card"

const announcements = [
  { title: "Confab 25 Easypaypack", location: "Spotify, Singapore", time: "2 days ago" },
  { title: "HR Policy Update", location: "Spotify, Singapore", time: "6 hours ago" },
  { title: "Leave Policy Update", location: "San Francisco, CA", time: "2 days ago" },
  { title: "Mobile Usage Policy", location: "New York, US", time: "2 days ago" },
]

export default function AnnouncementCard() {
  return (
    <Card className="shadow-sm rounded-xl">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Announcement and Celebration</h3>
          <button className="text-sm text-blue-600 hover:underline">View all</button>
        </div>
        <div className="space-y-3">
          {announcements.map((a, i) => (
            <div key={i} className="p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
              <p className="text-sm font-medium">{a.title}</p>
              <p className="text-xs text-gray-500">{a.location} • {a.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts"

const data = [
  { name: "Jan", hours: 90, projects: 70, issues: 40 },
  { name: "Feb", hours: 85, projects: 75, issues: 35 },
  { name: "Mar", hours: 95, projects: 80, issues: 50 },
  { name: "Apr", hours: 80, projects: 60, issues: 30 },
  { name: "May", hours: 100, projects: 85, issues: 45 },
  { name: "Jun", hours: 85, projects: 70, issues: 25 },
]

export default function Chart() {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="hours" fill="#8884d8" name="Production Hours" />
          <Bar dataKey="projects" fill="#82ca9d" name="Client Projects" />
          <Bar dataKey="issues" fill="#ffc658" name="Solved Issues" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// ---- CircleStat Component ----
type CircleStatProps = {
  label: string;
  value: number;
  percent: number;
  color?: string;
  gradient?: string;
};

const CircleStat: React.FC<CircleStatProps> = ({ label, value, percent, color = "bg-emerald-500", gradient }) => (
  <Card className={`flex flex-col items-center justify-center rounded-2xl shadow-lg p-6 transition-transform hover:scale-105 ${gradient ? gradient : color}`}> 
    <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-inner">
      <span className="text-2xl font-bold text-gray-900">{percent}%</span>
    </div>
    <h3 className="mt-3 text-white font-semibold">{label}</h3>
    <p className="text-lg text-gray-100">{value}</p>
  </Card>
);

// ---- TaskCard ----
type TaskCardProps = {
  title: string;
  description: string;
  status: "pending" | "completed";
};

const TaskCard: React.FC<TaskCardProps> = ({ title, description, status }) => (
  <Card className="rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition p-4">
    <CardHeader className="p-0 mb-2">
      <CardTitle className="text-lg font-semibold flex justify-between items-center">
        {title}
        <Badge variant={status === "completed" ? "default" : "secondary"}>
          {status}
        </Badge>
      </CardTitle>
    </CardHeader>
    <CardContent className="p-0 text-gray-600">{description}</CardContent>
  </Card>
);

// ---- AnnouncementCard ----
type AnnouncementProps = {
  message: string;
  date: string;
};

const AnnouncementCard: React.FC<AnnouncementProps> = ({ message, date }) => (
  <Card className="rounded-xl shadow-sm border border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
    <p className="text-gray-800 font-medium">{message}</p>
    <span className="text-sm text-gray-500">{date}</span>
  </Card>
);

// ---- Sample Data for Charts ----
const lineData = [
  { month: "Jan", value: 40 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 30 },
  { month: "Apr", value: 75 },
  { month: "May", value: 60 },
];

const barData = [
  { name: "WFH", count: 20 },
  { name: "Office", count: 45 },
  { name: "Leaves", count: 12 },
  { name: "Training", count: 8 },
];

const pieData = [
  { name: "Completed", value: 70, color: "#34d399" },
  { name: "Pending", value: 20, color: "#60a5fa" },
  { name: "Delayed", value: 10, color: "#f87171" },
];

// ---- Main Dashboard ----
export default function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-900 text-white p-6 flex flex-col gap-6">
        <h2 className="text-2xl font-bold tracking-wide">Easy Paypack</h2>
        <nav className="flex flex-col gap-3">
          <button className="text-left p-2 rounded-lg hover:bg-gray-700 transition">Dashboard</button>
          <button className="text-left p-2 rounded-lg hover:bg-gray-700 transition">Tasks</button>
          <button className="text-left p-2 rounded-lg hover:bg-gray-700 transition">Calendar</button>
          <button className="text-left p-2 rounded-lg hover:bg-gray-700 transition">Announcements</button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Header */}
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow">Add Task</button>
            <button className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300">Logout</button>
          </div>
        </header>

        {/* Circle Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <CircleStat label="Attendance" value={1234} percent={74} gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
          <CircleStat label="WFH" value={321} percent={25} gradient="bg-gradient-to-br from-indigo-400 to-indigo-600" />
          <CircleStat label="Leaves" value={56} percent={12} gradient="bg-gradient-to-br from-rose-400 to-rose-600" />
          <CircleStat label="Projects" value={89} percent={60} gradient="bg-gradient-to-br from-blue-400 to-purple-600" />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="tasks" className="w-full">
          <TabsList className="flex gap-3 bg-gray-100 rounded-xl p-2 w-fit">
            <TabsTrigger value="tasks" className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">Tasks</TabsTrigger>
            <TabsTrigger value="calendar" className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">Calendar</TabsTrigger>
            <TabsTrigger value="announcements" className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">Announcements</TabsTrigger>
            <TabsTrigger value="charts" className="px-4 py-2 rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">Charts</TabsTrigger>
          </TabsList>

          {/* Tasks */}
          <TabsContent value="tasks" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            <TaskCard title="UI Design" description="Finish the new dashboard UI mockups" status="pending" />
            <TaskCard title="API Integration" description="Integrate employee API to dashboard" status="completed" />
            <TaskCard title="Testing" description="Run unit tests on new features" status="pending" />
          </TabsContent>

          {/* Calendar */}
          <TabsContent value="calendar" className="mt-6">
            <Card className="rounded-xl shadow-md border border-gray-200 p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">September 2025</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Upcoming events will appear here...</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements */}
          <TabsContent value="announcements" className="grid gap-4 mt-6">
            <AnnouncementCard message="Office will remain closed on Friday for maintenance." date="Sept 20, 2025" />
            <AnnouncementCard message="Quarterly performance reviews start next week." date="Sept 22, 2025" />
          </TabsContent>

          {/* Charts */}
          <TabsContent value="charts" className="grid lg:grid-cols-3 gap-6 mt-6">
            {/* Line Chart */}
            <Card className="rounded-xl shadow-md border border-gray-200 p-6">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{ r: 5, fill: "#6366f1" }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card className="rounded-xl shadow-md border border-gray-200 p-6">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Work Distribution</CardTitle>
              </CardHeader>
              <CardContent className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Pie Chart */}
            <Card className="rounded-xl shadow-md border border-gray-200 p-6">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Task Status</CardTitle>
              </CardHeader>
              <CardContent className="h-60 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} innerRadius={50} paddingAngle={5}>
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

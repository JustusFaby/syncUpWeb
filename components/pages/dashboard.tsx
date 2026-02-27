'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts';
import { ChevronDown } from 'lucide-react';

const vacancyData = [
  { month: 'Jan', applicationSent: 620, interviews: 480, rejected: 220 },
  { month: 'Feb', applicationSent: 700, interviews: 550, rejected: 280 },
  { month: 'Mar', applicationSent: 850, interviews: 700, rejected: 320 },
  { month: 'Apr', applicationSent: 920, interviews: 800, rejected: 350 },
  { month: 'May', applicationSent: 1050, interviews: 900, rejected: 400 },
  { month: 'Jun', applicationSent: 950, interviews: 850, rejected: 380 },
  { month: 'Jul', applicationSent: 1100, interviews: 950, rejected: 420 },
  { month: 'Aug', applicationSent: 850, interviews: 780, rejected: 350 },
  { month: 'Sep', applicationSent: 900, interviews: 820, rejected: 360 },
  { month: 'Oct', applicationSent: 800, interviews: 700, rejected: 300 },
  { month: 'Nov', applicationSent: 750, interviews: 650, rejected: 280 },
  { month: 'Dec', applicationSent: 900, interviews: 800, rejected: 340 },
];

const jobApplications = [
  {
    id: 1,
    title: 'Jr. Front-end Developer',
    company: 'Microsoft',
    appliedOn: '08/08/2023',
    status: 'In-progress',
  },
  {
    id: 2,
    title: 'Senior Back-end Developer',
    company: 'Google',
    appliedOn: '24/07/2023',
    status: 'Applied',
  },
  {
    id: 3,
    title: 'UI/UX designer',
    company: 'Meta',
    appliedOn: '01/05/2023',
    status: 'Offered',
  },
];

const StatCard = ({ label, value, change, chartBars }: any) => (
  <div className="bg-card rounded-lg p-6 border border-border">
    <p className="text-sm text-muted-foreground mb-2">{label}</p>
    <div className="flex items-end justify-between">
      <div>
        <p className="text-3xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{change}</p>
      </div>
      {chartBars && (
        <div className="flex gap-1 items-end h-10">
          {chartBars.map((height: number, i: number) => (
            <div
              key={i}
              className="w-1 bg-primary rounded-sm"
              style={{ height: `${height * 10}px` }}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default function DashboardPage() {
  const [timeframe, setTimeframe] = useState('Last 30 Days');

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground flex items-center gap-2">
            Welcome back, Julie 👋
          </h1>
          <p className="text-muted-foreground mt-1">Here's what you need to focus on today</p>
        </div>
        <button className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition-all">
          {timeframe}
          <ChevronDown className="w-4 h-4 inline ml-2" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Active Jobs"
          value="03"
          change="+5 from yesterday"
          chartBars={[2, 3, 2, 4, 3, 2]}
        />
        <StatCard
          label="Jobs In Progress"
          value="03"
          change="+5 from yesterday"
          chartBars={[2, 2, 3, 3, 4, 2]}
        />
        <StatCard
          label="Shortlisted"
          value="03"
          change="+5 from yesterday"
          chartBars={[2, 4, 3, 2, 3, 4]}
        />
        <StatCard
          label="On Hold"
          value="03"
          change="+5 from yesterday"
          chartBars={[3, 2, 3, 4, 2, 3]}
        />
      </div>

      {/* Main Content Grid - Chart and Jobs Side by Side */}
      <div className="grid grid-cols-3 gap-6">
        {/* Vacancy Stats Chart */}
        <div className="col-span-2 bg-card rounded-lg p-6 border border-primary border-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Vacancy Stats</h2>
            <div className="flex gap-4 items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                <span className="text-sm text-foreground">Application Sent</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                <span className="text-sm text-foreground">Interviews</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-sm text-foreground">Rejected</span>
              </label>
              <select className="px-3 py-1 rounded-lg border border-border bg-background text-sm text-foreground">
                <option>This Year</option>
              </select>
            </div>
          </div>

        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={vacancyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="applicationSent"
              stroke="var(--chart-1)"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
              name="Application Sent"
            />
            <Line
              type="monotone"
              dataKey="interviews"
              stroke="var(--chart-4)"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
              name="Interviews"
            />
            <Line
              type="monotone"
              dataKey="rejected"
              stroke="var(--chart-5)"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
              name="Rejected"
            />
          </ComposedChart>
        </ResponsiveContainer>

          <div className="flex gap-8 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">37</span>
              <span className="text-muted-foreground">Application Sent</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">2</span>
              <span className="text-muted-foreground">Interviews</span>
            </div>
          </div>
        </div>

        {/* Recommended Jobs Sidebar */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">Recommended Jobs</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-3 rounded-lg border border-border hover:border-primary transition-all cursor-pointer group"
              >
                <div className="flex gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <div className="w-2 h-2 rounded-full bg-chart-4" />
                </div>
                <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-all">UI UX Designer</h4>
                <p className="text-xs text-muted-foreground">SyncUp Technologies</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                  <span>⭐ 4.5</span>
                  <span>📍 Bangalore</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Job Application Status Table */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Job Application Status</h2>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-foreground">New</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              <span className="text-sm text-foreground">In Progress</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded" />
              <span className="text-sm text-foreground">Pending Task</span>
            </label>
            <button className="text-muted-foreground hover:text-foreground text-sm">Sort By ⬍</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Job title</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Company</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Applied on</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {jobApplications.map((job) => (
                <tr key={job.id} className="border-b border-border hover:bg-muted transition-all">
                  <td className="py-4 px-4 text-foreground font-medium">{job.title}</td>
                  <td className="py-4 px-4">
                    <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      {job.company[0]}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{job.appliedOn}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === 'In-progress'
                          ? 'bg-accent text-accent-foreground'
                          : job.status === 'Applied'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary text-primary-foreground'
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


    </div>
  );
}

import React, { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const violationsData = [
  { time: "09:45 AM", desc: "No helmet", severity: "High", project: "Project A", worker: "John Max", status: "Pending", notification: { emailSent: true, sentAt: "09:46 AM", emailTo: "pm@email.com" } },
  { time: "10:12 AM", desc: "Unsafe scaffolding", severity: "Medium", project: "Project B", worker: "Maria Garcia", status: "Resolved", notification: { emailSent: false, sentAt: "", emailTo: "" } },
  { time: "10:30 AM", desc: "No gloves", severity: "Low", project: "Project C", worker: "Alex Bane", status: "Pending", notification: { emailSent: true, sentAt: "10:31 AM", emailTo: "pm@email.com" } },
  { time: "11:02 AM", desc: "No goggles", severity: "Medium", project: "Project B", worker: "Thomas Allen", status: "Resolved", notification: { emailSent: false, sentAt: "", emailTo: "" } },
  { time: "11:15 AM", desc: "No safety vest", severity: "High", project: "Project A", worker: "Jane Smith", status: "Pending", notification: { emailSent: true, sentAt: "11:16 AM", emailTo: "pm@email.com" } },
  { time: "11:40 AM", desc: "Broken goggles", severity: "High", project: "Project A", worker: "Timothy Richard", status: "Resolved", notification: { emailSent: true, sentAt: "11:41 AM", emailTo: "pm@email.com" } },
  { time: "12:00 PM", desc: "No mask", severity: "Low", project: "Project C", worker: "Alibaba Jew", status: "Pending", notification: { emailSent: false, sentAt: "", emailTo: "" } },
  { time: "12:20 PM", desc: "Improper harness", severity: "Medium", project: "Project B", worker: "Olamide Esther", status: "Pending", notification: { emailSent: true, sentAt: "12:21 PM", emailTo: "pm@email.com" } },
];

// For the violations by severity chart
const chartData = [
  { severity: "High", count: violationsData.filter(v => v.severity === "High").length },
  { severity: "Medium", count: violationsData.filter(v => v.severity === "Medium").length },
  { severity: "Low", count: violationsData.filter(v => v.severity === "Low").length },
];

export default function ViolationLogs() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Newest");

  // Filtering and searching
  const filtered = useMemo(() => {
    let filtered = violationsData;
    if (filter !== "All") filtered = filtered.filter(v => v.severity === filter);
    if (search)
      filtered = filtered.filter(
        v =>
          v.desc.toLowerCase().includes(search.toLowerCase()) ||
          v.worker.toLowerCase().includes(search.toLowerCase()) ||
          v.project.toLowerCase().includes(search.toLowerCase())
      );
    if (sort === "Newest") filtered = filtered.slice().reverse();
    if (sort === "Severity")
      filtered = filtered.slice().sort((a, b) =>
        a.severity === b.severity ? 0 
        : a.severity === "High" ? -1
        : b.severity === "High" ? 1 
        : a.severity === "Medium" ? -1 
        : 1
      );
    return filtered;
  }, [search, filter, sort]);

  return (
    <div className="bg-white rounded-xl shadow p-6 m-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Search Violations</label>
          <input
            type="text"
            placeholder="Type to search by description, project, or worker"
            className="border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400 w-full md:w-72"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-2">
          <div>
            <label className="block text-xs text-gray-600 mb-0.5">Filter by Severity</label>
            <select
              className="border border-gray-200 rounded px-2 py-1"
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-0.5">Sort</label>
            <select
              className="border border-gray-200 rounded px-2 py-1"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="Newest">Newest First</option>
              <option value="Severity">By Severity</option>
            </select>
          </div>
        </div>
      </div>

      {/* Violation count and chart */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-lg font-bold">
          Total Violations: <span className="text-blue-700">{filtered.length}</span>
        </div>
        <div className="w-full md:w-72 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="severity" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Violation Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 text-gray-800">
              <th className="py-2 px-2 text-left">Time</th>
              <th className="py-2 px-2 text-left">Description</th>
              <th className="py-2 px-2 text-left">Severity</th>
              <th className="py-2 px-2 text-left">Project</th>
              <th className="py-2 px-2 text-left">Worker</th>
              <th className="py-2 px-2 text-left">Status</th>
              <th className="py-2 px-2 text-left">Notification</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-400">No violations found.</td>
              </tr>
            ) : (
              filtered.map((v, i) => (
                <tr key={i} className="border-b last:border-b-0">
                  <td className="py-2 px-2">{v.time}</td>
                  <td className="py-2 px-2">{v.desc}</td>
                  <td className="py-2 px-2">
                    <span
                      className={
                        v.severity === "High"
                          ? "text-red-600 font-semibold"
                          : v.severity === "Medium"
                          ? "text-yellow-600 font-semibold"
                          : "text-green-600 font-semibold"
                      }
                    >
                      {v.severity}
                    </span>
                  </td>
                  <td className="py-2 px-2">{v.project}</td>
                  <td className="py-2 px-2">{v.worker}</td>
                  <td className="py-2 px-2">
                    {v.status === "Resolved" ? (
                      <span className="text-green-600 font-semibold">Resolved</span>
                    ) : (
                      <span className="text-orange-600 font-semibold">Pending</span>
                    )}
                  </td>
                  <td className="py-2 px-2">
                    {v.notification.emailSent ? (
                      <span className="inline-flex flex-col gap-0.5 text-green-600 font-semibold">
                        <span>Email sent</span>
                        <span className="text-xs text-gray-500">
                          {v.notification.sentAt} <br />
                          To: {v.notification.emailTo}
                        </span>
                      </span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">Not sent</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
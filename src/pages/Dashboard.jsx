import React from "react";

// dummy data for illustration
const overviewStats = [
  { label: "Total Site Workers", value: 12, icon: "👷" },
  { label: "Active Projects", value: 5, icon: "🏗️" },
  { label: "Reported Safety Violations Today", value: 8, icon: "🚩" },
  { label: "Emergency Alerts Triggered", value: 2, icon: "🚨" },
  { label: "Avg. Safety Compliance Score", value: "92%", icon: "✅" },
  { label: "Current Weather Status", value: "☀️ Sunny, 32°C", icon: "🌦️" },
];

const recentViolations = [
  { id: 1, time: "10:14 AM", desc: "No helmet", severity: "High", resolved: false, project: "A", worker: "John Max" },
  { id: 2, time: "09:45 AM", desc: "No safety vest", severity: "Medium", resolved: true, project: "B", worker: "Olamide Esther" },
  { id: 3, time: "09:30 AM", desc: "Unsafe scaffolding", severity: "High", resolved: false, project: "A", worker: "Maria Garcia" },
  { id: 4, time: "08:58 AM", desc: "No gloves", severity: "Low", resolved: true, project: "C", worker: "Alex Bane" },
  { id: 5, time: "08:15 AM", desc: "No goggles", severity: "Medium", resolved: false, project: "B", worker: "Thomas Allen" },
  {id: 6, time: "10:15 AM", desc: "No helmet", severity: "High", resolved: false, project: "C", worker: "Lance Nora"},
  {id: 7, time: "15:13 PM", desc: "Broken goggles", severity: "High", resolved: true, project: "A", worker: "Timothy Richard"},
  {id: 8, time: "14:45 PM", desc: "No mask", severity: "Low", resolved: false, project: "C", worker: "Alibaba Jew"}
];

const smartAlerts = [
  { type: "Fire Detection", time: "Today 7:45 AM", active: false },
  { type: "Fall Detected (Wearable)", time: "Today 9:03 AM", active: true },
  { type: "Evacuation Triggered", time: "—", active: false },
  { type: "Equipment Malfunction", time: "Today 10:00 AM", active: true },
];

const topCompliant = [
  { name: "John Max", team: "A", compliance: "100%" },
  { name: "Lance Nora", team: "C", compliance: "100%" },
];

const frequentFlagged = [
  { name: "Timothy Richard", team: "A", flags: 4 },
  { name: "John Max", team: "A", flags: 3 },
];

const siteActivity = [
  { name: "John Max", timeIn: "07:30", timeOut: "15:30", ppe: true },
  { name: "Jane Smith", timeIn: "07:45", timeOut: "13.46", ppe: false },
  { name: "Alibaba Jew", timeIn: "08:00", timeOut: "17:00", ppe: true },
  { name: "Maria Garcia", timeIn: "08:30", timeOut: "14:23", ppe: true },
  {name: "Ryan Gray", timeIn: "07:13", timeOut: "16:57", ppe: false},
  {name: "Thomas Allen", timeIn: "10:13", timeOut: "18:00", ppe: true},
  {name: "Timothy Richard", timeIn: "08:17", timeOut: "16:23", ppe: true},
  {name: "Chloe Mary", timeIn: "07:12", timeOut: "18:24", ppe: false},
  {name: "Olamide Esther", timeIn: "07:02", timeOut: "18:12", ppe: true},
  {name: "Lola Desire", timeIn: "08:26", timeOut: "17:34", ppe: false},
  {name: "Alex Bane", timeIn: "07:45", timeOut: "17:35", ppe: true},
  {name: "Lance Nora", timeIn: "09:12", timeOut: "15:23", ppe: true}
];

export default function DashboardContents() {
  return (
    <main className="bg-gray-50 pt-20 px-4 pb-8">
      <div className="space-y-8">
        {/* 1. Overview Cards */}
        <div className="grid grid-cols-2 grid-rows-3 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* 1st card */}
         <div>
          {overviewStats.slice(0,1).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
          </div>
         {/* 2nd card*/}
         <div>
          {overviewStats.slice(1,2).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
         </div>
         {/* 3rd card */}
         <div>
          {overviewStats.slice(2,3).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
         </div>
        {/* 4th card */}
        <div>
          {overviewStats.slice(3,4).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
        </div>
        {/*5th card*/}
        <div>
          {overviewStats.slice(4,5).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text=gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
        </div>
        {/*6th card*/}
        <div>
          {overviewStats.slice(5,6).map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow flex flex-col items-center p-4">
              <span className="text-3xl">{stat.icon}</span>
              <div className="mt-2 text-2xl font-bold">{stat.value}</div>
              <div className="text-gray-600 text-xs text-center">{stat.label}</div>
            </div>
          ))}
        </div>
        </div>

        {/* 2. Real-Time Site Activity */}
        <div className="bg-white rounded-xl shadow p-6 mt-[-10px]">
          <div className="font-semibold text-lg mb-2">Real-Time Site Activity</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-100">
                  <th>Worker</th>
                  <th>Time In</th>
                  <th>Time Out</th>
                  <th>PPE Status</th>
                </tr>
              </thead>
              <tbody>
                {siteActivity.map((worker) => (
                  <tr key={worker.name} className="border-b border-gray-50">
                    <td>{worker.name}</td>
                    <td>{worker.timeIn}</td>
                    <td>{worker.timeOut || <span className="text-gray-400">—</span>}</td>
                    <td>
                      {worker.ppe ? (
                        <span className="text-green-600 font-bold">Compliant</span>
                      ) : (
                        <span className="text-red-600 font-bold">No PPE</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Violation Log Snapshot */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-semibold text-lg">Violation Log Snapshot</span>
            <div className="space-x-2">
              <button className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">By Project</button>
              <button className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">By Worker</button>
              <button className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">By Severity</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-100">
                  <th>Time</th>
                  <th>Description</th>
                  <th>Severity</th>
                  <th>Project</th>
                  <th>Worker</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentViolations.map((v) => (
                  <tr key={v.id} className="border-b border-gray-50">
                    <td>{v.time}</td>
                    <td>{v.desc}</td>
                    <td className={
                      v.severity === "High" ? "text-red-600" :
                        v.severity === "Medium" ? "text-yellow-600" : "text-green-600"
                    }>
                      {v.severity}
                    </td>
                    <td>{v.project}</td>
                    <td>{v.worker}</td>
                    <td>
                      {v.resolved ? (
                        <span className="text-green-600 font-bold">Resolved</span>
                      ) : (
                        <span className="text-orange-600 font-bold">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Smart Alerts */}
        <div className="bg-white rounded-xl shadow p-6">
          <span className="font-semibold text-lg mb-2 block">Smart Alerts & Notifications</span>
          <ul className="space-y-2">
            {smartAlerts.map((alert, i) => (
              <li key={i} className="flex items-center space-x-2">
                <span className={alert.active ? "text-red-600" : "text-gray-400"}>{alert.type}</span>
                <span className="text-xs text-gray-500">{alert.time}</span>
                {alert.active && <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 rounded">Active</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Worker Compliance Monitor */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow p-6">
            <span className="font-semibold text-lg mb-2 block">Top Compliant Workers</span>
            <ul>
              {topCompliant.map((w, idx) => (
                <li key={idx} className="flex justify-between border-b border-gray-50 py-1">
                  <span>{w.name} <span className="text-xs text-gray-400">({w.team})</span></span>
                  <span className="text-green-600">{w.compliance}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <span className="font-semibold text-lg mb-2 block">Frequently Flagged Individuals</span>
            <ul>
              {frequentFlagged.map((w, idx) => (
                <li key={idx} className="flex justify-between border-b border-gray-50 py-1">
                  <span>{w.name} <span className="text-xs text-gray-400">({w.team})</span></span>
                  <span className="text-red-600">{w.flags} flags</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

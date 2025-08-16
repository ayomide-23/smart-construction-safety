import React, { useState} from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";

// Dummy Data 
const complianceData = [
  { date: '2025-07-01', rate: 92 },
  { date: '2025-07-02', rate: 90 },
  { date: '2025-07-03', rate: 85 },
  { date: '2025-07-04', rate: 89 },
  { date: '2025-07-05', rate: 94 },
  { date: '2025-07-06', rate: 96 },
  { date: '2025-07-07', rate: 98 },
  { date: '2025-07-08', rate: 97 },
  { date: '2025-07-09', rate: 99 },
  { date: '2025-07-10', rate: 97 },
];

const attendanceData = [
  { date: '2025-07-01', workers: 45 },
  { date: '2025-07-02', workers: 48 },
  { date: '2025-07-03', workers: 50 },
  { date: '2025-07-04', workers: 40 },
  { date: '2025-07-05', workers: 44 },
  { date: '2025-07-06', workers: 47 },
  { date: '2025-07-07', workers: 49 },
  { date: '2025-07-08', workers: 46 },
  { date: '2025-07-09', workers: 51 },
  { date: '2025-07-10', workers: 60 },
];

const violationTypes = [
  { type: 'No Ref Jacket', count: 19 },
  { type: 'No Helmet', count: 12 },
  { type: 'Unsafe Behavior', count: 8 },
  { type: 'No Gloves', count: 7 },
  { type: 'No Safety Boot', count: 4 },
];

const resolvedVsUnresolved = [
  { name: 'Resolved', value: 38 },
  { name: 'Unresolved', value: 9 },
];

// Action items and recommendations (dummy)
const actionItems = [
  { id: 1, title: "Resolve open helmet violations", due: "2025-07-12", status: "Pending" },
  { id: 2, title: "Conduct PPE refresher training for Team Alpha", due: "2025-07-15", status: "Pending" },
  { id: 3, title: "Review site entry logs for repeated offenders", due: "2025-07-18", status: "In Progress" },
];
const recommendations = [
  "Increase PPE spot checks in Zone B.",
  "Schedule toolbox talk on site safety for all teams.",
  "Consider deploying additional signage near restricted areas.",
];

// Custom report builder options (demo)
const defaultFilters = {
  dateFrom: '2025-07-01',
  dateTo: '2025-07-10',
  violationType: 'All',
  status: 'All',
};

function ComplianceRateChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold mb-2">Compliance Rate Progression</div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={complianceData} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} unit="%" />
          <ReTooltip />
          <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function AttendanceChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold mb-2">Attendance Chart</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={attendanceData} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />
          <ReTooltip />
          <Bar dataKey="workers" fill="#facc15" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function MostCommonViolationsChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold mb-2">Most Common Types of Violation</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={violationTypes} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="type" />
          <YAxis allowDecimals={false} />
          <ReTooltip />
          <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ResolvedUnresolvedViolationsChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold mb-2">Resolved vs Unresolved Violations</div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={resolvedVsUnresolved}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
            outerRadius={70}
            dataKey="value"
          >
            {resolvedVsUnresolved.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? "#22c55e" : "#ef4444"} />
            ))}
          </Pie>
          <Legend />
          <ReTooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function ActionItemsSection() {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-4">
      <div className="font-semibold mb-2">Action Items</div>
      <ul>
        {actionItems.map(item => (
          <li key={item.id} className="mb-1 flex items-center justify-between text-sm">
            <span>
              <span className="font-medium">{item.title}</span> (Due: {item.due})
            </span>
            <span className={
              item.status === "Pending"
                ? "bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs"
                : "bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs"
            }>
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecommendationsSection() {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-4">
      <div className="font-semibold mb-2">Recommendations</div>
      <ul className="list-disc ml-6 text-sm">
        {recommendations.map((rec, i) => (
          <li key={i}>{rec}</li>
        ))}
      </ul>
    </div>
  );
}

function DownloadReportButton() {
  const handleDownload = () => {
    // In production, generate/download report here.
    alert("Report downloaded!");
  };
  return (
    <button
      onClick={handleDownload}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
    >
      Download Full Report
    </button>
  );
}

function CustomReportBuilder() {
  const [filters, setFilters] = useState(defaultFilters);

  const handleChange = e => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    // In production, filter & generate a real report/analytics here.
    alert(`Custom report generated for ${filters.dateFrom} to ${filters.dateTo} with type ${filters.violationType} and status ${filters.status} (demo)`);
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2 w-full md:w-auto">
      <div className="font-semibold mb-1">Custom Report Builder</div>
      <div className="flex flex-wrap gap-2">
        <div>
          <label className="block text-xs text-gray-600">From</label>
          <input
            type="date"
            name="dateFrom"
            value={filters.dateFrom}
            onChange={handleChange}
            className="border border-gray-200 rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-600">To</label>
          <input
            type="date"
            name="dateTo"
            value={filters.dateTo}
            onChange={handleChange}
            className="border border-gray-200 rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-600">Violation Type</label>
          <select
            name="violationType"
            value={filters.violationType}
            onChange={handleChange}
            className="border border-gray-200 rounded px-2 py-1"
          >
            <option>All</option>
            {violationTypes.map((v, i) => (
              <option key={i}>{v.type}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-600">Status</label>
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="border border-gray-200 rounded px-2 py-1"
          >
            <option>All</option>
            <option>Resolved</option>
            <option>Unresolved</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={handleGenerate}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded font-semibold"
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ReportAndAnalysis() {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="md:text-3xl font-bold mb-6">Reports & Analysis</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ComplianceRateChart />
        <AttendanceChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <MostCommonViolationsChart />
        <ResolvedUnresolvedViolationsChart />
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <ActionItemsSection />
        <RecommendationsSection />
      </div>
      <div className="mt-8 flex flex-col md:flex-row gap-4">
        <DownloadReportButton />
        <CustomReportBuilder />
      </div>
    </div>
  );
}
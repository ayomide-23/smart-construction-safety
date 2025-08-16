import React, { useState } from "react";

// Dummy data for illustration; replace with backend/API fetch
const mockData = {
  "2025-07-10": {
    workers: [
      { name: "John Max", present: true },
      { name: "Jane Smith", present: true },
      { name: "Alibaba Jew", present: true },
      { name: "Maria Garcia", present: false },
      { name: "Ryan Gray", present: true },
    ],
    violations: [
      { time: "09:45 AM", type: "No helmet", worker: "John Max", severity: "High" },
      { time: "10:30 AM", type: "Improper harness", worker: "Olamide Esther", severity: "Medium" },
      { time: "11:15 AM", type: "Unsafe scaffolding", worker: "Maria Garcia ", severity: "Medium" },
      { time: "12:20 PM", type: "No mask", worker: "Alibaba Jew", severity: "Medium" },
      { time: "12:20 PM", type: "No gloves", worker: "Alex Bane", severity: "Low" },
    ],
    notifications: [
      { time: "09:46 AM", type: "Email", to: "pm@email.com", about: "No helmet by John Max" },
      { time: "11:16 AM", type: "Email", to: "pm@email.com", about: "Unsafe scaffolfing by Maria Garcia" },
    ]
  },
  "2025-07-11": {
    // ...another day's data
  }
};

function analyzeDay(data) {
  if (!data) return null;
  const presentWorkers = data.workers.filter(w => w.present);
  const absentWorkers = data.workers.filter(w => !w.present);
  const violators = [...new Set(data.violations.map(v => v.worker))];
  const totalViolations = data.violations.length;
  const complianceRate = presentWorkers.length === 0
    ? 100
    : Math.round(((presentWorkers.length - violators.length) / presentWorkers.length) * 100);

  // Violations by type
  const violationTypes = {};
  for (const v of data.violations) {
    violationTypes[v.type] = (violationTypes[v.type] || 0) + 1;
  }

  // Most common violation
  const mostCommonViolation = Object.entries(violationTypes).sort((a, b) => b[1] - a[1])[0]?.[0];

  // Build summary
  return {
    presentWorkers,
    absentWorkers,
    violators,
    totalViolations,
    complianceRate,
    mostCommonViolation,
    notifications: data.notifications,
    allViolations: data.violations,
  };
}

export default function AIOverview() {
  const [date, setDate] = useState("2025-07-10");
  const [summary, setSummary] = useState(analyzeDay(mockData[date]));

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setSummary(analyzeDay(mockData[e.target.value]));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow md: m-14">
      <h1 className="text-2xl font-bold mb-4">AI Overview</h1>
      <div className="mb-4">
        <label className="block text-sm mb-1 font-semibold">Select Date</label>
        <input
          type="date"
          className="border rounded px-3 py-2"
          value={date}
          onChange={handleDateChange}
          min="2025-07-01"
          max="2025-07-11"
        />
      </div>
      {summary ? (
        <div>
          {/* Natural Language Summary */}
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded">
            <strong>Summary for {date}:</strong>
            <div className="mt-1">
              {summary.presentWorkers.length} workers were present.{" "}
              {summary.absentWorkers.length > 0 && (
                <span>
                  {summary.absentWorkers.length} absent: {summary.absentWorkers.map(w => w.name).join(", ")}.
                </span>
              )}
              <br />
              {summary.violators.length === 0
                ? "No violations were detected. Compliance was perfect!"
                : (
                  <>
                    <span className="text-orange-700 font-semibold">{summary.violators.length} workers</span> had violations.
                    Most common: <span className="font-semibold">{summary.mostCommonViolation}</span>.
                    Compliance rate: <span className="font-semibold">{summary.complianceRate}%</span>.
                  </>
                )}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-gray-100 rounded">
              <div className="text-xs text-gray-600">Present Workers</div>
              <div className="text-xl font-bold">{summary.presentWorkers.length}</div>
              <div className="text-sm">{summary.presentWorkers.map(w => w.name).join(", ")}</div>
            </div>
            <div className="p-4 bg-gray-100 rounded">
              <div className="text-xs text-gray-600">Total Violations</div>
              <div className="text-xl font-bold">{summary.totalViolations}</div>
              <div className="text-sm">{summary.allViolations.map(v => v.type).join(", ")}</div>
            </div>
            <div className="p-4 bg-gray-100 rounded">
              <div className="text-xs text-gray-600">Compliance Rate</div>
              <div className="text-xl font-bold">{summary.complianceRate}%</div>
            </div>
            <div className="p-4 bg-gray-100 rounded">
              <div className="text-xs text-gray-600">Notifications Sent</div>
              <div className="text-xl font-bold">{summary.notifications.length}</div>
              <div className="text-xs text-gray-500">
                {summary.notifications.map(notif =>
                  <div key={notif.time}>
                    {notif.type} to {notif.to} at {notif.time} <br />
                    <span className="italic">{notif.about}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* List of Violators */}
          <div className="mb-4">
            <div className="font-semibold mb-1">Violators:</div>
            {summary.violators.length === 0
              ? <span className="text-green-600">None! 🟢</span>
              : <ul className="list-disc ml-5">
                  {summary.violators.map(w => <li key={w}>{w}</li>)}
                </ul>
            }
          </div>

          {/* List of all violations */}
          <div className="mb-4">
            <div className="font-semibold mb-1">All Violations:</div>
            <ul className="list-disc ml-5">
              {summary.allViolations.map((v, i) =>
                <li key={i}>
                  {v.time} - {v.type} by {v.worker} (<span className="font-semibold">{v.severity}</span>)
                </li>
              )}
            </ul>
          </div>
        </div>
      ) : (
        <div className="text-gray-500">No data for this date.</div>
      )}
    </div>
  );
}
import React, { useState, useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer} from "recharts";

// worker data
const workersData = [
  {
    id: "W001",
    name: "John Max",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    role: "Electrician",
    team: "Alpha",
    project: "Project A",
    contact: "08012345678",
    email: "johnmax@email.com",
    status: "On-site",
    compliance: 100,
    violations: 0,
    location: [120, 80],
    recentActivity: [
      { time: "11:00 AM", activity: "Checked in" },
      { time: "11:10 AM", activity: "PPE compliance verified" }
    ],
    training: ["Safety 101", "Electrical Safety"],
    attendance: [
      { date: "2025-07-09", in: "07:10", out: "17:00" }
    ]
  },
  {
    id: "W002",
    name: "Jane Smith",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    role: "Supervisor",
    team: "Beta",
    project: "Project B",
    contact: "08087654321",
    email: "janesmith@email.com",
    status: "Off-site",
    compliance: 96,
    violations: 1,
    location: [300, 120],
    recentActivity: [
      { time: "10:50 AM", activity: "Checked out" },
      { time: "09:15 AM", activity: "PPE violation: No helmet" }
    ],
    training: ["Safety 101", "Supervisor Seminar"],
    attendance: [
      { date: "2025-07-09", in: "07:40", out: "10:50" }
    ]
  },
  {
    id: "W003",
    name: "Alibaba Jew",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    role: "Laborer",
    team: "Alpha",
    project: "Project A",
    contact: "08023456789",
    email: "alibbaba.jew@email.com",
    status: "On-site",
    compliance: 78,
    violations: 3,
    location: [200, 200],
    recentActivity: [
      { time: "11:20 AM", activity: "PPE violation: No vest" },
      { time: "09:50 AM", activity: "Checked in" }
    ],
    training: ["Safety 101"],
    attendance: [
      { date: "2025-07-09", in: "09:50", out: "" }
    ]
  },
  {
    id: "W004",
    name: "Olamide Esther",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    role: "Rigger",
    team: "Gamma",
    project: "Project C",
    contact: "08045678901",
    email: "olamideesther23@email.com",
    status: "On-site",
    compliance: 88,
    violations: 1,
    location: [60, 220],
    recentActivity: [
      { time: "10:35 AM", activity: "Checked in" }
    ],
    training: ["Safety 101", "Rigging"],
    attendance: [
      { date: "2025-07-09", in: "10:35", out: "" }
    ]
  },
  {
    id: "W005",
    name: "Maria Garcia",
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    role: "Welder", 
    team: "Delta",
    project: "Project B",
    contact: "08056789012",
    email: "mariagarc45@gmail.com",
    status: "On-site",
    compliance: 92,
    violations: 2,
    location: [350, 150],
    recentActivity: [
      { time: "11:30 AM", activity: "Checked in" },
      { time: "10:00 AM", activity: "PPE violation: No gloves" }
    ],
    training: ["Safety 101", "Welding Safety"],
    attendance: [
      { date: "2025-07-09", in: "10:00", out: "" }
    ]
  },
  {
    id: "W006",
    name: "Alex Bane", 
    avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    role: "Carpenter",
    team: "Alpha",
    project: "Project C",
    contact: "08067890123",
    email: "alexxxbane@gmail.com",
    status: "Off-site",
    compliance: 85, 
    violations: 2,
    location: [400, 100],
    recentActivity: [
      { time: "09:30 AM", activity: "Checked out" },
      { time: "08:50 AM", activity: "PPE violation: No goggles" }
    ],
    training: ["Safety 101", "Carpentry Safety"],
    attendance: [
      { date: "2025-07-09", in: "08:50", out: "09:30" }
    ]
  },
  {
    id: "W007",
    name: "Thomas Allen", 
    avatar: "https://randomuser.me/api/portraits/men/7.jpg",
    role: "Plumber",
    team: "Beta",
    project: "Project A",
    contact: "08078901234",
    email: "thomasallen@gmail.com",
    status: "On-site",
    compliance: 97,
    violations: 0,
    location: [150, 180],
    recentActivity: [
      { time: "10:20 AM", activity: "Checked in" }
    ],
    training: ["Safety 101", "Plumbing Safety"],
    attendance: [
      { date: "2025-07-09", in: "10:20", out: "" }
    ]
  },
  {
    id: "W008",
    name: "Timothy Richard",
    avatar: "https://randomuser.me/api/portraits/men/8.jpg",
    role: "Foreman",
    team: "Gamma",
    project: "Project B",
    contact: "08089012345",
    email: "timothyrichard421@gmail.com",
    status: "On-site",
    compliance: 99,
    violations: 0,
    location: [250, 140],
    recentActivity: [
      { time: "11:10 AM", activity: "Checked in" },
      { time: "10:45 AM", activity: "PPE compliance verified" }
    ],
    training: ["Safety 101", "Foreman Training"],
    attendance: [
      { date: "2025-07-09", in: "10:45", out: "" }
    ]
  },
  {
    id: "W009",
    name: " Chloe Mary",
    avatar: "https://randomuser.me/api/portraits/women/9.jpg",
    role: "Safety Officer",
    team: "Delta",
    project: "Project C",
    contact: "08090123456",
    email: "marychloe@@yahoo.com",
    status: "On-site",
    compliance: 100,
    violations: 0,
    location: [300, 200],
    recentActivity: [
      { time: "11:00 AM", activity: "Checked in" },
      { time: "10:30 AM", activity: "Safety inspection completed" }
    ],
    training: ["Safety 101", "Safety Officer Training"],
    attendance: [
      { date: "2025-07-09", in: "10:30", out: "" }
    ]
  },
  {
    id: "W010",
    name: "Lola Desire",
    avatar: "https://randomuser.me/api/portraits/women/10.jpg",
    role: "Site Engineer",
    team: "Alpha",
    project: "Project A",
    contact: "08001234567",
    email: "loladesire@gmail.com",
    status: "Off-site",
    compliance: 95,
    violations: 1,
    location: [180, 90],
    recentActivity: [
      { time: "09:40 AM", activity: "Checked out" },
      { time: "09:00 AM", activity: "PPE violation: No mask" }
    ],
    training: ["Safety 101", "Engineering Safety"],
    attendance: [
      { date: "2025-07-09", in: "09:00", out: "09:40" }
    ]
  },
  {
    id: "W011",
    name: "Ryan Gray",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    role: "Site Manager",
    team: "Beta",
    project: "Project B",
    contact: "08012345678",
    email: "ryangray@gmail.com",
    status: "Off-site",
    compliance: 90,
    violations: 2,
    location: [400, 50],
    recentActivity: [
      { time: "10:15 AM", activity: "Checked out" },
      { time: "09:30 AM", activity: "PPE violation: No gloves" }
    ],
    training: ["Safety 101", "Management Training"],
    attendance: [
      { date: "2025-07-09", in: "09:30", out: "10:15" }
    ]
  },
  {
    id: "W012",
    name: "Lance Nora",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    role: "Carpenter",
    team: "Beta",
    project: "Project C",
    contact: "07065438474",
    email: "lancenora@gmail.com",
    satus: "Off-site",
    compliance: 89,
    violations: 0,
    location: [312, 50],
    recentActivity: [
      { time: "10:15 AM", activity: "Checked out" },
      { time: "09:30 AM", activity: "PPE violation: No gloves" }
    ],
    training: ["Safety 101", "Management Training"],
    attendance: [
      { date: "2025-07-09", in: "09:30", out: "10:15" }
    ]
  }
];

// Pie chart colors
const COLORS = ["#22C55E", "#FACC15", "#F87171", "#60A5FA"];

// Helper for compliance pie chart
function compliancePieData(workers) {
  return [
    {
      name: "Compliant (>=98%)",
      value: workers.filter(w => w.compliance >= 98).length
    },
    {
      name: "Good (90-97%)",
      value: workers.filter(w => w.compliance >= 90 && w.compliance < 98).length
    },
    {
      name: "Needs Improvement (80-89%)",
      value: workers.filter(w => w.compliance >= 80 && w.compliance < 90).length
    },
    {
      name: "Low (<80%)",
      value: workers.filter(w => w.compliance < 80).length
    }
  ];
}

// site map size
const SITE_MAP_WIDTH = 400;
const SITE_MAP_HEIGHT = 240;

// Worker Table Component
function WorkerTable({ data, onViewProfile }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow mb-6">
      <table className="w-full text-sm bg-white">
        <thead>
          <tr className="bg-gray-50 text-gray-700">
            <th className="py-2 px-2 text-left">Name</th>
            <th className="py-2 px-2 text-left">Role</th>
            <th className="py-2 px-2 text-left">Team</th>
            <th className="py-2 px-2 text-left">Project</th>
            <th className="py-2 px-2 text-left">Compliance</th>
            <th className="py-2 px-2 text-left">Status</th>
            <th className="py-2 px-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((w) => (
            <tr key={w.id} className="border-b last:border-b-0">
              <td className="py-2 px-2 flex items-center gap-2">
                <img src={w.avatar} alt={w.name} className="w-7 h-7 rounded-full" />
                <span>{w.name}</span>
              </td>
              <td className="py-2 px-2">{w.role}</td>
              <td className="py-2 px-2">{w.team}</td>
              <td className="py-2 px-2">{w.project}</td>
              <td className="py-2 px-2">
                <span
                  className={
                    w.compliance >= 98
                      ? "text-green-600 font-bold"
                      : w.compliance >= 90
                      ? "text-yellow-600 font-bold"
                      : w.compliance >= 80
                      ? "text-orange-600 font-bold"
                      : "text-red-600 font-bold"
                  }
                >
                  {w.compliance}%
                </span>
              </td>
              <td className="py-2 px-2">
                {w.status === "On-site" ? (
                  <span className="text-green-600 font-semibold">On-site</span>
                ) : (
                  <span className="text-gray-400 font-semibold">Off-site</span>
                )}
              </td>
              <td className="py-2 px-2">
                <button
                  onClick={() => onViewProfile(w)}
                  className="text-blue-600 hover:underline text-xs"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// individual worker profile modal
function WorkerProfile({ worker, onClose }) {
  if (!worker) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-40 bg-black bg-opacity-20">
      <div className="bg-white rounded-xl shadow-lg max-w-lg w-full p-6 relative">
        <button
          className="absolute right-3 top-3 text-gray-400 hover:text-gray-700 text-xl"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="flex items-center gap-4 mb-4">
          <img src={worker.avatar} alt={worker.name} className="w-16 h-16 rounded-full border-2" />
          <div>
            <div className="text-lg font-bold">{worker.name}</div>
            <div className="text-xs text-gray-500">{worker.role} | {worker.team}</div>
            <div className="mt-1 text-xs">
              <span className="text-gray-500">Status: </span>
              {worker.status === "On-site" ? (
                <span className="text-green-600 font-semibold">On-site</span>
              ) : (
                <span className="text-gray-400 font-semibold">Off-site</span>
              )}
            </div>
          </div>
        </div>
        <div className="mb-2 text-sm">
          <span className="font-semibold">Contact:</span> {worker.contact} <br />
          <span className="font-semibold">Email:</span> {worker.email}
        </div>
        <div className="mb-2 flex flex-wrap gap-4">
          <div>
            <span className="font-semibold">Compliance Rate:</span>
            <div
              className={
                worker.compliance >= 98
                  ? "text-green-600 font-bold"
                  : worker.compliance >= 90
                  ? "text-yellow-600 font-bold"
                  : worker.compliance >= 80
                  ? "text-orange-600 font-bold"
                  : "text-red-600 font-bold"
              }
            >
              {worker.compliance}%
            </div>
          </div>
          <div>
            <span className="font-semibold">Violations:</span>
            <div className={worker.violations === 0 ? "text-green-600" : "text-red-600"}>
              {worker.violations}
            </div>
          </div>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Training:</span>
          <ul className="text-xs ml-2">
            {worker.training.map((t, i) => (
              <li key={i} className="text-gray-600">{t}</li>
            ))}
          </ul>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Attendance:</span>
          <ul className="text-xs ml-2">
            {worker.attendance.map((a, i) => (
              <li key={i} className="text-gray-600">
                {a.date}: {a.in} - {a.out || "—"}
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Recent Activity:</span>
          <ul className="text-xs ml-2">
            {worker.recentActivity.map((a, i) => (
              <li key={i}>{a.time} - {a.activity}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Worker Site Map
function WorkerSiteMap({ workers }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6">
      <div className="font-semibold mb-2">Worker Locations on Site Map</div>
      <div className="overflow-x-auto">
      <div
        className="relative mx-auto rounded border bg-gray-100"
        style={{ width: SITE_MAP_WIDTH, height: SITE_MAP_HEIGHT }}
      >
        {/*site plan*/}
        {workers.map((w) =>
          w.status === "On-site" ? (
            <div
              key={w.id}
              className="absolute"
              style={{
                left: w.location[0],
                top: w.location[1],
                transform: "translate(-50%,-50%)"
              }}
              title={w.name}
            >
              <img
                src={w.avatar}
                alt={w.name}
                className="w-7 h-7 rounded-full border-2 border-blue-500 shadow"
              />
              <span className="block text-[10px] text-center text-blue-700 font-semibold">
                {w.name.split(" ")[0]}
              </span>
            </div>
          ) : null
        )}
      </div>
      </div>
    </div>
  );
}

// Top Compliant & Frequently Flagged
function WorkerHighlights({ workers }) {
  const top = [...workers].sort((a, b) => b.compliance - a.compliance)[0];
  const flagged = [...workers].sort((a, b) => b.violations - a.violations)[0];
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 bg-white rounded-xl shadow p-4">
        <div className="font-semibold mb-1">Top Compliant Worker</div>
        <div className="flex items-center gap-2">
          <img src={top.avatar} alt={top.name} className="w-9 h-9 rounded-full" />
          <div>
            <div className="font-bold">{top.name}</div>
            <div className="text-xs text-green-600">Compliance: {top.compliance}%</div>
            <div className="text-xs text-gray-400">{top.role}, {top.team}</div>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-xl shadow p-4">
        <div className="font-semibold mb-1">Frequently Flagged Individual</div>
        <div className="flex items-center gap-2">
          <img src={flagged.avatar} alt={flagged.name} className="w-9 h-9 rounded-full" />
          <div>
            <div className="font-bold">{flagged.name}</div>
            <div className="text-xs text-red-600">Violations: {flagged.violations}</div>
            <div className="text-xs text-gray-400">{flagged.role}, {flagged.team}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Quick Actions
function WorkerQuickActions() {
  return (
    <div className="flex gap-2 mb-6">
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
        onClick={() => alert("New Worker Added!")}
      >
        Add New Worker
      </button>
      <button
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold"
        onClick={() => alert("Exported!")}
      >
        Export Worker List
      </button>
      <button
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-semibold"
        onClick={() => alert("Assign to Project")}
      >
        Assign to Project/Team
      </button>
    </div>
  );
}

// Compliance Pie Chart
function CompliancePieChart({ workers }) {
  const data = compliancePieData(workers);
  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6 w-full md:w-80">
      <div className="font-semibold mb-2">Compliance Rates Across Workers</div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={60}
            label={({ name, percent }) =>
              `${name.split(" ")[0]} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// Main Workers Page
export default function Workers() {
  const [search, setSearch] = useState("");
  const [filterProject, setFilterProject] = useState("All");
  const [filterTeam, setFilterTeam] = useState("All");
  const [sort, setSort] = useState("Name");
  const [profile, setProfile] = useState(null);

  // Table Data: Search, Filter, Sort
  const filteredWorkers = useMemo(() => {
    let w = [...workersData];
    if (filterProject !== "All") w = w.filter(wr => wr.project === filterProject);
    if (filterTeam !== "All") w = w.filter(wr => wr.team === filterTeam);
    if (search)
      w = w.filter(
        wr =>
          wr.name.toLowerCase().includes(search.toLowerCase()) ||
          wr.role.toLowerCase().includes(search.toLowerCase()) ||
          wr.id.toLowerCase().includes(search.toLowerCase())
      );
    if (sort === "Name") w = w.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Compliance") w = w.sort((a, b) => b.compliance - a.compliance);
    if (sort === "Violations") w = w.sort((a, b) => b.violations - a.violations);
    return w;
  }, [search, filterProject, filterTeam, sort]);

  // All unique projects/teams
  const projects = ["All", ...Array.from(new Set(workersData.map(w => w.project)))];
  const teams = ["All", ...Array.from(new Set(workersData.map(w => w.team)))];
  

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 md: m-10">
      {/* Quick Actions */}
      <WorkerQuickActions/>

      {/* Top Compliant & Flagged */}
      <div className="flex flex-col md:flex-row gap-4">
        <CompliancePieChart workers={workersData} />
        <WorkerHighlights workers={workersData} />
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-2 mb-4 items-end">
        <div>
          <label className="block text-xs text-gray-600 mb-0.5">Project</label>
          <select
            className="border border-gray-200 rounded px-2 py-1"
            value={filterProject}
            onChange={e => setFilterProject(e.target.value)}
          >
            {projects.map((p, i) => (
              <option key={i}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-0.5">Team</label>
          <select
            className="border border-gray-200 rounded px-2 py-1"
            value={filterTeam}
            onChange={e => setFilterTeam(e.target.value)}
          >
            {teams.map((t, i) => (
              <option key={i}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-0.5">Sort By</label>
          <select
            className="border border-gray-200 rounded px-2 py-1"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="Name">Name</option>
            <option value="Compliance">Compliance Rate</option>
            <option value="Violations">Violations</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs text-gray-600 mb-0.5">Search</label>
          <input
            type="text"
            className="border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400 w-full"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, role or ID"
          />
        </div>
      </div>

      {/* Worker Table */}
      <WorkerTable data={filteredWorkers} onViewProfile={setProfile} />

      {/* Worker Locations on Site Map */}
      <WorkerSiteMap workers={workersData} />

      {/* Worker Profile Drawer/Modal */}
      {profile && <WorkerProfile worker={profile} onClose={() => setProfile(null)} />}
    </div>
  );
}
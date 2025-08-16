import react from "react";
import Siderbar from './components/Siderbar';
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs'
import Workers from "./pages/Workers";
import Report from "./pages/Reports"
import AIOverview from "./pages/ai-overview";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
    <div className='flex h-screen bg-gray-50'>
      <Siderbar/>
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar/>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/logs" element={<Logs/>} />
              <Route path="/workers" element={<Workers/>} />
              <Route path="/reports" element={<Report/>} />
              <Route path="/ai-overview" element={<AIOverview/>} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
    </>
  )
}

export default App

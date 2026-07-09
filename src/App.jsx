import "./App.css";
import { Routes, Route } from "react-router-dom";
import SportsForm from "./pages/SportsForm";
import Feedback from "./pages/Feedback";
import Attendance from "./pages/Attendance";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">
      <h1 className="text-3xl font-bold mb-6">Welcome to the App</h1>

      <div className="space-x-4 mb-8">
        <a href="/sportsform" className="text-blue-600 hover:underline">
          Sports Form
        </a>

        <a href="/feedback" className="text-blue-600 hover:underline">
          Feedback
        </a>

        <a href="/attendance" className="text-blue-600 hover:underline">
          Attendance
        </a>
      </div>

      <Routes>
        <Route path="/sportsform" element={<SportsForm />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/attendance" element={<Attendance />} />
      </Routes>
    </div>
  );
}

export default App;
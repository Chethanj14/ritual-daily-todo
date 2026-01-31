import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";

import Religious from "./pages/Religious";
import Student from "./pages/Student";
import WorkingAge from "./pages/WorkingAge";
import OldAge from "./pages/OldAge";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/religious" />} />
          <Route path="/religious" element={<Religious />} />
          <Route path="/student" element={<Student />} />
          <Route path="/working-age" element={<WorkingAge />} />
          <Route path="/old-age" element={<OldAge />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

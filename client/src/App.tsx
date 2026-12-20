
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import Dashboard from "./pages/jobseeker/Dashboard";import Jobs from "./pages/jobs/Jobs";
import JobDetails from "./pages/jobs/JobDetails";
import MyApplications from "./pages/jobseeker/MyApplications";
import EmployerDashboard from "./pages/employer/Dashboard";
import CreateJob from "./pages/employer/CreateJob";
import EditJob from "./pages/employer/EditJob";
import EmployerApplications from "./pages/employer/Applications";

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Jobseeker Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={["jobseeker"]} />}>
  <Route path="/jobseeker/dashboard" element={<Dashboard />} />
  <Route path="/jobseeker/applications" element={<MyApplications />} />
</Route>
      

      {/* Employer Protected Routes */}
   <Route element={<ProtectedRoute allowedRoles={["employer"]} />}>
  <Route
    path="/employer/dashboard"
    element={<EmployerDashboard />}
  />
  <Route
    path="/employer/jobs/create"
    element={<CreateJob />}
  />
  <Route
  path="/employer/jobs/edit/:id"
  element={<EditJob />}
/>
<Route
  path="/employer/applications"
  element={<EmployerApplications />}
/>
</Route>
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
    </Routes>
  );
};

export default App;

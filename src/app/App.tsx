import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { LandingPage } from "./pages/landing";
import { LoginPage } from "./pages/login";
import { SignupPage } from "./pages/signup";
import { CustomerDashboard } from "./pages/customer-dashboard";
import { WorkerDashboard } from "./pages/worker-dashboard";
import { PostJobPage } from "./pages/post-job";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/customer/post-job" element={<PostJobPage />} />
        <Route path="/customer/search" element={<CustomerDashboard />} />
        <Route path="/worker/dashboard" element={<WorkerDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
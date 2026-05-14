import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import DashboardLayout from "./components/layout/DashboardLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import GuestDelights from "./pages/GuestDelights";
import DailyTasks from "./pages/DailyTasks";
import ButlerHuddles from "./pages/ButlerHuddles";
import Vault from "./pages/Vault";
import Roster from "./pages/Roster";

// Placeholder for unbuilt pages
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-4 w-full animate-in fade-in duration-500 items-center justify-center min-h-[60vh] text-center">
      <h2 className="text-3xl font-bold text-primary tracking-tight">{title}</h2>
      <p className="text-muted-foreground tracking-wide max-w-md">
        This module is currently under construction. It will feature the Vista Operations standard UI aesthetic once completed.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/delights" element={<GuestDelights />} />
          <Route path="/tasks" element={<DailyTasks />} />
          <Route path="/huddles" element={<ButlerHuddles />} />
          
          <Route path="/training" element={<PlaceholderPage title="Training & Quiz" />} />
          <Route path="/roster" element={<Roster />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/properties" element={<PlaceholderPage title="Properties" />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

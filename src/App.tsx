import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { LayoutDashboard, FileText, Map, Settings, Plus, Printer, Truck } from "lucide-react";
import Dashboard from "./pages/Dashboard";
import CampaignWizard from "./pages/CampaignWizard";
import MapModule from "./pages/MapModule";
import SupplierIntegration from "./pages/SupplierIntegration";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight">RealPrint</h1>
          <p className="text-slate-400 text-sm mt-1">Operations Platform</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link to="/campaigns/new" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors text-blue-400">
            <Plus size={20} />
            New Campaign
          </Link>
          <Link to="/map" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">
            <Map size={20} />
            Territories
          </Link>
          <Link to="/suppliers" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">
            <Printer size={20} />
            Suppliers
          </Link>
          <Link to="/tracking" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">
            <Truck size={20} />
            Tracking
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
              <span className="text-sm font-medium">AD</span>
            </div>
            <div>
              <p className="text-sm font-medium">Demo Admin</p>
              <p className="text-xs text-slate-400">Head Office</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-gray-800">MVP Demo Mode</h2>
          <div className="flex items-center gap-4">
            <button className="text-sm text-gray-500 hover:text-gray-900">
              <Settings size={20} />
            </button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/campaigns/new" element={<CampaignWizard />} />
          <Route path="/map" element={<MapModule />} />
          <Route path="/suppliers" element={<SupplierIntegration />} />
          <Route path="/tracking" element={<div className="p-8"><h1 className="text-2xl font-bold">Tracking Module</h1><p className="mt-4 text-gray-600">Coming soon in next phase.</p></div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

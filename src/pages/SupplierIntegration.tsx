import React from "react";
import { Printer, Settings, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

export default function SupplierIntegration() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Supplier Integration</h1>
          <p className="text-gray-500 mt-1">Manage API connections to print and distribution partners.</p>
        </div>
        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Settings size={18} />
          Configure Webhooks
        </button>
      </div>

      <div className="grid gap-6">
        {/* Primary Print Partner */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <Printer size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">PrintHub Enterprise</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
                    <CheckCircle size={14} />
                    API Connected
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm text-gray-500">Last sync: 2 mins ago</span>
                </div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <RefreshCw size={20} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t pt-6">
            <div>
              <p className="text-sm text-gray-500 font-medium">Endpoint URL</p>
              <p className="text-sm font-mono mt-1 text-gray-800">https://api.printhub.com/v2/jobs</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Authentication</p>
              <p className="text-sm mt-1 text-gray-800">Bearer Token (Hidden)</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Active Jobs</p>
              <p className="text-sm mt-1 text-gray-800 font-semibold">14</p>
            </div>
          </div>
        </div>

        {/* Distribution Partner */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
                <AlertCircle size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">LocalDrop Logistics</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1 text-sm text-amber-600 font-medium">
                    <AlertCircle size={14} />
                    Email Fallback Mode
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm text-gray-500">No API available</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t pt-6">
            <div>
              <p className="text-sm text-gray-500 font-medium">Dispatch Email</p>
              <p className="text-sm mt-1 text-gray-800">jobs@localdrop.com.au</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Format</p>
              <p className="text-sm mt-1 text-gray-800">Structured PDF + CSV</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Active Drops</p>
              <p className="text-sm mt-1 text-gray-800 font-semibold">8</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, ChevronRight, Upload, Map as MapIcon, Printer } from "lucide-react";

const STEPS = ["Details", "Creative", "Print Specs", "Territory", "Review"];

export default function CampaignWizard() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "JUST_LISTED",
    objective: "",
    printSize: "DL",
    printStock: "150gsm Gloss",
    printSides: "Double",
    totalQuantity: 5000,
  });

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    try {
      // Create campaign
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          agentId: "agent-1", // Mocked for MVP
          officeId: "office-1", // Mocked for MVP
        }),
      });
      if (res.ok) {
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to create campaign", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">New Campaign</h1>
        <p className="text-gray-500 mt-1">Plan and order your letterbox drop.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-300"
          style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
        ></div>
        
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-col items-center gap-2 bg-gray-50 px-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
              i < step ? "bg-blue-600 border-blue-600 text-white" :
              i === step ? "bg-white border-blue-600 text-blue-600" :
              "bg-white border-gray-300 text-gray-400"
            }`}>
              {i < step ? <Check size={20} /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${i <= step ? "text-gray-900" : "text-gray-400"}`}>{s}</span>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-xl border shadow-sm min-h-[400px]">
        {step === 0 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold">Campaign Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Title</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  placeholder="e.g. 12 Smith St Just Listed"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
                <select 
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option value="JUST_LISTED">Just Listed</option>
                  <option value="JUST_SOLD">Just Sold</option>
                  <option value="AUCTION">Auction Reminder</option>
                  <option value="MARKET_UPDATE">Market Update</option>
                  <option value="FARMING">Farming / Prospecting</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold">Creative & Artwork</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload size={32} />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Upload Print-Ready PDF</h3>
              <p className="text-gray-500 mt-1">Drag and drop your artwork here, or click to browse.</p>
              <p className="text-xs text-gray-400 mt-4">Must include 3mm bleed. CMYK color profile.</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold">Print Specifications</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                <select 
                  className="w-full border border-gray-300 rounded-md px-4 py-2"
                  value={formData.printSize}
                  onChange={e => setFormData({...formData, printSize: e.target.value})}
                >
                  <option value="DL">DL (99 x 210mm)</option>
                  <option value="A5">A5 (148 x 210mm)</option>
                  <option value="A4">A4 (210 x 297mm)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Paper Stock</label>
                <select 
                  className="w-full border border-gray-300 rounded-md px-4 py-2"
                  value={formData.printStock}
                  onChange={e => setFormData({...formData, printStock: e.target.value})}
                >
                  <option value="150gsm Gloss">150gsm Gloss</option>
                  <option value="150gsm Silk">150gsm Silk</option>
                  <option value="250gsm Gloss">250gsm Gloss</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold">Drop Territory</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 flex items-start gap-4">
              <MapIcon className="text-blue-600 shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-blue-900">Map Module Integration</h3>
                <p className="text-blue-800 text-sm mt-1">
                  In the full version, this step opens the interactive map to draw polygons or select radius drops.
                  For this MVP demo, we'll default to a 5,000 household radius drop.
                </p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Quantity</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-4 py-2"
                value={formData.totalQuantity}
                onChange={e => setFormData({...formData, totalQuantity: parseInt(e.target.value)})}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold">Review & Submit</h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4 border">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-500">Campaign</span>
                <span className="font-medium">{formData.title || "Untitled"}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-500">Specs</span>
                <span className="font-medium">{formData.printSize}, {formData.printStock}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-500">Quantity</span>
                <span className="font-medium">{formData.totalQuantity.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 text-lg font-bold">
                <span>Estimated Cost</span>
                <span>${(formData.totalQuantity * 0.15).toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-8">
        <button 
          onClick={handleBack}
          disabled={step === 0}
          className="px-6 py-2 border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
        >
          Back
        </button>
        {step === STEPS.length - 1 ? (
          <button 
            onClick={handleSubmit}
            className="px-6 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            Submit to Printer
            <Check size={18} />
          </button>
        ) : (
          <button 
            onClick={handleNext}
            className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Next Step
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

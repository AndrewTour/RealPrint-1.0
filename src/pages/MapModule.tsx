import React from "react";
import { MapContainer, TileLayer, Circle, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapModule() {
  const center: [number, number] = [-33.8688, 151.2093]; // Sydney

  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Territory Planning</h1>
        <p className="text-gray-500 mt-1">Define and save your farming areas and drop zones.</p>
      </div>
      
      <div className="flex-1 bg-white border rounded-xl shadow-sm overflow-hidden relative">
        <div className="absolute top-4 left-4 z-[1000] bg-white p-4 rounded-lg shadow-lg border w-80">
          <h3 className="font-semibold mb-4">Area Selection</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-3 py-2 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium text-sm">
              Radius Drop (Selected)
            </button>
            <button className="w-full text-left px-3 py-2 rounded hover:bg-gray-50 border border-transparent text-gray-700 font-medium text-sm">
              Draw Polygon
            </button>
            <button className="w-full text-left px-3 py-2 rounded hover:bg-gray-50 border border-transparent text-gray-700 font-medium text-sm">
              Select Suburb
            </button>
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Est. Households</span>
              <span className="font-bold">5,240</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Est. Cost</span>
              <span className="font-bold">$786.00</span>
            </div>
          </div>
        </div>

        <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Circle center={center} radius={1500} pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.2 }}>
            <Popup>
              <strong>Sydney CBD Radius</strong><br/>
              Est. 5,240 households
            </Popup>
          </Circle>
        </MapContainer>
      </div>
    </div>
  );
}

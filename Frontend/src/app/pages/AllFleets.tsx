import { useEffect, useState, useCallback } from "react";
import { motion } from "motion/react";
import { Truck, MapPin, Calendar, DollarSign, User } from "lucide-react";
import TruckShipmentsModal from "../components/TruckShipmentsModal";
interface TruckData {
  id: number;
  truck_number: string;
  truck_type: string;
  max_weight: number;
  current_load: number;
  length: number;
  width: number;
  height: number;
  current_location: {
    coords: { lat: number; lng: number };
    address: string;
    city: string;
  };
  route_destination: {
    coords: { lat: number; lng: number };
    address: string;
    city: string;
  };
  available_from: string;
  available_till: string;
  is_available: boolean;
  base_price_per_km: number;
  fuel_type: string;
  is_refrigerated: boolean;
  hazardous_certified: boolean;
  driver_name: string;
  driver_contact: string;
  insurance_company: string;
  truck_photos: { url: string; filename: string }[];
  created_at: string;
}

export default function AllFleets() {
  const [trucks, setTrucks] = useState<TruckData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTruck, setSelectedTruck] = useState<{
    id: number;
    truck_number: string;
  } | null>(null);

  const fetchTrucks = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/transporter/trucks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch trucks");

      setTrucks(data.trucks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrucks();
  }, [fetchTrucks]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading fleet data...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">All Fleet Trucks</h1>
        <p className="text-gray-500 text-sm">
          Manage and track all your registered trucks
        </p>
      </div>

      {/* Empty State */}
      {trucks.length === 0 && (
        <div className="bg-white p-8 rounded-xl border text-center">
          <Truck className="mx-auto w-10 h-10 text-gray-400 mb-3" />
          <p className="text-gray-500">No trucks added yet.</p>
        </div>
      )}

      {/* Trucks Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {trucks.map((truck) => (
          <motion.div
            key={truck.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <span
                className={`text-sm px-3 py-1 rounded-full ${truck.is_available ?  "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
              >
                {truck.is_available ? "Empty" : "Confirmed Load"}
              </span>
              <span className="text-xs text-gray-400">#{truck.id}</span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gray-600" />
                <span>
                  {truck.truck_number} ({truck.truck_type})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                <span>{truck.current_location?.address || "N/A"}</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>{truck.route_destination?.address || "N/A"}</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span>
                  Available:{" "}
                  {new Date(truck.available_from).toLocaleDateString()} -{" "}
                  {new Date(truck.available_till).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-gray-600" />
                <span>
                  ₹{truck.base_price_per_km} per km • {truck.fuel_type}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-600" />
                <span>
                  {truck.driver_name} • {truck.driver_contact}
                </span>
              </div>

              {truck.is_refrigerated && (
                <span className="inline-block text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">
                  Refrigerated
                </span>
              )}
              {truck.hazardous_certified && (
                <span className="inline-block text-xs px-2 py-1 rounded bg-red-100 text-red-700">
                  Hazardous Certified
                </span>
              )}
            </div>
            <button
              onClick={() =>
                setSelectedTruck({
                  id: truck.id,
                  truck_number: truck.truck_number,
                })
              }
              className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              View Assigned Shipments
            </button>
          </motion.div>
        ))}
        {selectedTruck && (
          <TruckShipmentsModal
            truckId={selectedTruck.id}
            truckNumber={selectedTruck.truck_number}
            onClose={() => setSelectedTruck(null)}
          />
        )}
      </div>
    </div>
  );
}

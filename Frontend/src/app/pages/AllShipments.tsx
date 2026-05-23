import { useEffect, useState, useCallback } from "react";
import { motion } from "motion/react";
import { Package, MapPin, Clock, Truck } from "lucide-react";

interface Shipment {
  id: number;
  source: string;
  destination: string;
  weight: number;
  load_type: string;
  shipment_date: string;
  priority: string;
  created_at: string;
  match_found: boolean;
  status: string;
}

export default function AllShipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchShipments = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/shipper/shipments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch shipments");
      }

      setShipments(data.shipments);

      console.log("Fetched shipments:", data.shipments);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShipments();
  }, [fetchShipments]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading shipments...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">All Shipments</h1>
        <p className="text-gray-500 text-sm">
          Manage and track all your shipments
        </p>
      </div>

      {/* Empty State */}
      {shipments.length === 0 && (
        <div className="bg-white p-8 rounded-xl border text-center">
          <Package className="mx-auto w-10 h-10 text-gray-400 mb-3" />
          <p className="text-gray-500">No shipments created yet.</p>
        </div>
      )}

      {/* Shipments Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {shipments.map((shipment) => (
          <motion.div
            key={shipment.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700">
                {shipment.priority}
              </span>
              <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700">
                {shipment.status}
              </span>
              <span className="text-xs text-gray-400">
                #{shipment.id}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                <span>{shipment.source}</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>{shipment.destination}</span>
              </div>

              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gray-600" />
                <span>{shipment.weight} kg • {shipment.load_type}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span>
                  Pickup:{" "}
                  {new Date(shipment.shipment_date).toLocaleString()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

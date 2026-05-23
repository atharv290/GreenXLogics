import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface Shipment {
  match_id: number;
  shipment_id: number;
  truck_id: number;
  score: number;
  deadhead_km: number;
  revenue_km: number;
  utilization: number;
  status: string;
  created_at: string;
  source: string;
  destination: string;
  weight: string;
  contact_name: string;
  shipment_date: string;
  expected_delivery_time: string;
  load_type: string;
}

interface Props {
  truckId: number;
  truckNumber: string;
  onClose: () => void;
}

export default function TruckShipmentsModal({
  truckId,
  truckNumber,
  onClose,
}: Props) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/api/transporter/trucks/${truckId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setShipments(data.shipments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const confirmShipment = async (
    shipmentId: number,
    truckId: number,
    matchId: number,
  ) => {
    try {
      const token = localStorage.getItem("token");
    console.log("Confirming shipment", { shipmentId, truckId, matchId });
      const res = await fetch(`http://localhost:5000/api/transporter/trucks/confirm`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shipmentId,
          truckId,
          matchId,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // Update UI locally
      setShipments((prev) =>
        prev.map((s) =>
          s.match_id === matchId ? { ...s, status: "confirmed" } : s,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl p-6 relative shadow-lg">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500"
        >
          <X />
        </button>

        <h2 className="text-xl font-bold mb-4">Shipments for {truckNumber}</h2>

        {loading ? (
          <p className="text-gray-500">Loading shipments...</p>
        ) : shipments.length === 0 ? (
          <p className="text-gray-500">No assigned shipments.</p>
        ) : (
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {shipments.map((shipment) => (
              <div
                key={shipment.shipment_id}
                className="border rounded-lg p-4 space-y-2"
              >
                <p>
                  <strong>Pickup:</strong> {shipment.source}
                </p>
                <p>
                  <strong>Drop:</strong> {shipment.destination}
                </p>
                <p>
                  <strong>Weight:</strong> {shipment.weight} kg
                </p>
                <p>
                  <strong>Contact:</strong> {shipment.contact_name}
                </p>
                <p>
                  <strong>Shipment Date:</strong> {shipment.shipment_date}
                </p>
                <p>
                  <strong>Expected Delivery:</strong>{" "}
                  {shipment.expected_delivery_time}
                </p>

                <div className="flex justify-between items-center mt-3">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      shipment.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {shipment.status}
                  </span>

                  {shipment.status !== "confirmed" && (
                    <button
                      onClick={() =>
                        confirmShipment(
                          shipment.shipment_id,
                          shipment.truck_id,
                          shipment.match_id,
                        )
                      }
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                    >
                      Accept & Confirm
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

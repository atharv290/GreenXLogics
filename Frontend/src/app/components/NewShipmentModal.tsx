import { useState, useCallback, useMemo } from "react";
import {
  GoogleMap,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";

const loadTypes = ["General Cargo", "Perishable", "Hazardous", "Fragile", "Oversized", "Liquid"];
const truckTypes = ["Open", "Closed", "Refrigerated", "Flatbed"];
const priorities = ["Low", "Medium", "High"];

type Location = { lat: number; lng: number };
type ShipmentLocation = { coords: Location; address: string };

interface NewShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormData {
  weight: string;
  length: string;
  width: string;
  height: string;
  loadType: string;
  pickupTime: string;
  expectedDeliveryTime: string;
  priority: string;
  preferredTruckType: string;
  fragile: boolean;
  insuranceRequired: boolean;
  instructions: string;
  contactName: string;
  contactPhone: string;
  pickupLocation?: ShipmentLocation;
  dropLocation?: ShipmentLocation;
}

const defaultFormData: FormData = {
  weight: "",
  length: "",
  width: "",
  height: "",
  loadType: "",
  pickupTime: "",
  expectedDeliveryTime: "",
  priority: "Medium",
  preferredTruckType: "",
  fragile: false,
  insuranceRequired: false,
  instructions: "",
  contactName: "",
  contactPhone: "",
};

export default function NewShipmentModal({ isOpen, onClose, onSuccess }: NewShipmentModalProps) {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [activeMarker, setActiveMarker] = useState<"pickup" | "drop">("pickup");
  const [loadingAddress, setLoadingAddress] = useState(false);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  const mapCenter = useMemo(() => ({ lat: 20, lng: 78 }), []);

  // Generic input change handler
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value, type, checked } = e.target;
      setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    },
    []
  );

  // Map click handler for pickup/drop location
  const handleMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (!event.latLng) return;
      const coords = { lat: event.latLng.lat(), lng: event.latLng.lng() };
      setLoadingAddress(true);

      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: coords }, (results, status) => {
        setLoadingAddress(false);
        if (status === "OK" && results && results[0]) {
          const location: ShipmentLocation = { coords, address: results[0].formatted_address };
          setFormData((prev) =>
            activeMarker === "pickup"
              ? { ...prev, pickupLocation: location }
              : { ...prev, dropLocation: location }
          );
        } else {
          alert("Unable to fetch address. Please try again.");
        }
      });
    },
    [activeMarker]
  );

  // Centralized form validation
  const isFormValid = useMemo(() => {
    const requiredFields = [
      "weight", "length", "width", "height",
      "loadType", "pickupTime", "priority",
      "preferredTruckType", "contactName", "contactPhone"
    ];
    const filled = requiredFields.every((field) => formData[field as keyof FormData]?.toString().trim() !== "");
    const locations = formData.pickupLocation && formData.dropLocation;
    return filled && !!locations;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!isFormValid) return alert("Please fill all required fields and select pickup/drop locations.");

      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/shipper/shipments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        });

        const data = await res.json();
        if (!res.ok) return alert(data.message || "Error creating shipment");

        alert("Shipment Created Successfully 🚛");
        setFormData(defaultFormData);
        onSuccess();
        onClose();
      } catch (err) {
        console.error(err);
        alert("Server error, please try again later.");
      }
    },
    [formData, isFormValid, onClose, onSuccess]
  );

  if (!isOpen) return null;
  if (!isLoaded) return <p>Loading map...</p>;

  // Reusable Input Component
  const Input = ({ label, name, type = "text", placeholder, required = false }: any) => (
    <div className="flex flex-col">
      <label className="text-sm font-medium mb-1">{label}{required && " *"}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={formData[name as keyof FormData] as string}
        onChange={handleChange}
        className="w-full border p-2 rounded-lg focus:outline-green-500 focus:ring-1 focus:ring-green-500"
        required={required}
      />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-4xl shadow-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold mb-4">Create New Shipment</h2>

        {/* Pickup / Drop Selector */}
        <div className="mb-4 flex gap-3">
          {["pickup", "drop"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveMarker(type as "pickup" | "drop")}
              className={`px-4 py-2 rounded-lg font-medium ${
                activeMarker === type ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)} Location
            </button>
          ))}
        </div>

        {/* Map */}
        <div className="mb-4 h-80 rounded-lg overflow-hidden border border-gray-300">
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "100%" }}
            center={mapCenter}
            zoom={5}
            onClick={handleMapClick}
          >
            {formData.pickupLocation && <Marker position={formData.pickupLocation.coords} label="P" />}
            {formData.dropLocation && <Marker position={formData.dropLocation.coords} label="D" />}
          </GoogleMap>
        </div>
        {loadingAddress && <p className="text-sm text-gray-500">Fetching address...</p>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Weight (kg)" name="weight" type="number" required />
            <Input label="Length (m)" name="length" type="number" required />
            <Input label="Width (m)" name="width" type="number" required />
            <Input label="Height (m)" name="height" type="number" required />

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Load Type *</label>
              <select name="loadType" value={formData.loadType} onChange={handleChange} className="w-full border p-2 rounded-lg" required>
                <option value="">Select Load Type</option>
                {loadTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Preferred Truck Type *</label>
              <select name="preferredTruckType" value={formData.preferredTruckType} onChange={handleChange} className="w-full border p-2 rounded-lg" required>
                <option value="">Select Truck Type</option>
                {truckTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <Input label="Pickup Time *" name="pickupTime" type="datetime-local" required />
            <Input label="Expected Delivery Time" name="expectedDeliveryTime" type="datetime-local" />

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Priority</label>
              <select name="priority" value={formData.priority} onChange={handleChange} className="w-full border p-2 rounded-lg">
                {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="fragile" checked={formData.fragile} onChange={handleChange} /> Fragile
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="insuranceRequired" checked={formData.insuranceRequired} onChange={handleChange} /> Insurance
              </label>
            </div>

            <Input label="Instructions" name="instructions" />
            <Input label="Contact Name *" name="contactName" required />
            <Input label="Contact Phone *" name="contactPhone" type="phone" required />
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button type="submit" disabled={!isFormValid} className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:bg-gray-300">Submit</button>
          </div>
        </form>

        {/* Location Preview */}
        <div className="mt-4 text-sm text-gray-500 space-y-1">
          {formData.pickupLocation && <p>Pickup: {formData.pickupLocation.address} ({formData.pickupLocation.coords.lat.toFixed(5)}, {formData.pickupLocation.coords.lng.toFixed(5)})</p>}
          {formData.dropLocation && <p>Drop: {formData.dropLocation.address} ({formData.dropLocation.coords.lat.toFixed(5)}, {formData.dropLocation.coords.lng.toFixed(5)})</p>}
        </div>
      </div>
    </div>
  );
}

import { useState, useCallback, useMemo } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

const truckTypes = ["Container Truck", "Open", "Closed", "Refrigerated", "Flatbed"];
const fuelTypes = ["Diesel", "Petrol", "Electric", "CNG"];

interface Location {
  coords: { lat: number; lng: number };
  address: string;
  city: string;
}

interface TransporterTruckFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface TruckData {
  truck_number: string;
  truck_type: string;
  max_weight: string;
  current_load: string;
  length: string;
  width: string;
  height: string;
  currentLocation?: Location;
  routeDestination?: Location;
  available_from: string;
  available_till: string;
  is_available: boolean;
  base_price_per_km: string;
  fuel_type: string;
  is_refrigerated: boolean;
  hazardous_certified: boolean;
  insurance_valid_till: string;
  driver_name: string;
  driver_contact: string;
  insurance_company: string;
  truck_photos: File[];
}

const defaultTruckData: TruckData = {
  truck_number: "",
  truck_type: "",
  max_weight: "",
  current_load: "",
  length: "",
  width: "",
  height: "",
  currentLocation: undefined,
  routeDestination: undefined,
  available_from: "",
  available_till: "",
  is_available: true,
  base_price_per_km: "",
  fuel_type: "",
  is_refrigerated: false,
  hazardous_certified: false,
  insurance_valid_till: "",
  driver_name: "",
  driver_contact: "",
  insurance_company: "",
  truck_photos: [],
};

export default function TransporterTruckForm({ isOpen, onClose, onSuccess }: TransporterTruckFormProps) {
  const [truckData, setTruckData] = useState<TruckData>(defaultTruckData);
  const [activeMarker, setActiveMarker] = useState<"current" | "destination">("current");
  const [loadingAddress, setLoadingAddress] = useState(false);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  const mapCenter = useMemo(() => ({ lat: 20, lng: 78 }), []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value, type, checked, files } = e.target;
      if (type === "file" && files) {
        setTruckData((prev) => ({ ...prev, [name]: Array.from(files) }));
      } else {
        setTruckData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
      }
    },
    []
  );

  const handleMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (!event.latLng) return;
      const coords = { lat: event.latLng.lat(), lng: event.latLng.lng() };
      setLoadingAddress(true);

      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: coords }, (results, status) => {
        setLoadingAddress(false);
        if (status === "OK" && results && results[0]) {
          const result = results[0];
          let city = "";
          result.address_components.forEach((comp) => {
            if (comp.types.includes("locality")) city = comp.long_name;
          });

          const location: Location = {
            coords,
            address: result.formatted_address,
            city,
          };

          setTruckData((prev) =>
            activeMarker === "current"
              ? { ...prev, currentLocation: location }
              : { ...prev, routeDestination: location }
          );
        } else {
          alert("Unable to fetch address. Please try again.");
        }
      });
    },
    [activeMarker]
  );

  const isFormValid = useMemo(() => {
    const requiredFields = [
      "truck_number",
      "truck_type",
      "max_weight",
      "current_load",
      "length",
      "width",
      "height",
      "available_from",
      "available_till",
      "base_price_per_km",
      "fuel_type",
      "insurance_valid_till",
      "driver_name",
      "driver_contact",
    ];
    const filled = requiredFields.every((f) => truckData[f as keyof TruckData]?.toString().trim() !== "");
    const locations = truckData.currentLocation && truckData.routeDestination;
    return filled && !!locations;
  }, [truckData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!isFormValid) return alert("Please fill all required fields and select locations on the map.");

      try {
        const token = localStorage.getItem("token");
        const formDataObj = new FormData();

        // Append simple fields
        const simpleFields: (keyof TruckData)[] = [
          "truck_number",
          "truck_type",
          "max_weight",
          "current_load",
          "length",
          "width",
          "height",
          "available_from",
          "available_till",
          "base_price_per_km",
          "fuel_type",
          "insurance_valid_till",
          "is_available",
          "is_refrigerated",
          "hazardous_certified",
          "driver_name",
          "driver_contact",
          "insurance_company",
        ];

        simpleFields.forEach((key) => {
          const value = truckData[key];
          if (typeof value === "boolean") formDataObj.append(key, value ? "true" : "false");
          else if (value !== undefined && value !== null) formDataObj.append(key, String(value));
        });

        // Append locations
        if (truckData.currentLocation) {
          formDataObj.append("current_lat", String(truckData.currentLocation.coords.lat));
          formDataObj.append("current_lng", String(truckData.currentLocation.coords.lng));
          formDataObj.append("current_address", truckData.currentLocation.address);
          formDataObj.append("current_city", truckData.currentLocation.city);
        }

        if (truckData.routeDestination) {
          formDataObj.append("destination_lat", String(truckData.routeDestination.coords.lat));
          formDataObj.append("destination_lng", String(truckData.routeDestination.coords.lng));
          formDataObj.append("destination_address", truckData.routeDestination.address);
          formDataObj.append("destination_city", truckData.routeDestination.city);
        }

        // Append truck photos
        truckData.truck_photos.forEach((file) => formDataObj.append("truck_photos[]", file));
        console.log("Submitting form with data:", Object.fromEntries(formDataObj.entries()));
        const res = await fetch("http://localhost:5000/api/transporter/trucks", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formDataObj,
        });

        const data = await res.json();
        if (!res.ok) return alert(data.message || "Error adding truck");

        alert("Truck added successfully 🚚");
        setTruckData(defaultTruckData);
        onSuccess();
        onClose();
      } catch (err) {
        console.error(err);
        alert("Server error, please try again later.");
      }
    },
    [truckData, isFormValid, onClose, onSuccess]
  );

  if (!isOpen) return null;
  if (!isLoaded) return <p>Loading map...</p>;

  const ReadOnlyInput = ({ label, value }: { label: string; value: string | number | undefined }) => (
    <div className="flex flex-col">
      <label className="text-sm font-medium mb-1">{label}</label>
      <input type="text" value={value ?? ""} readOnly className="w-full border p-2 rounded-lg bg-gray-100" />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-5xl shadow-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold mb-4">Add New Truck</h2>

        {/* Current / Destination Selector */}
        <div className="mb-4 flex gap-3">
          {["current", "destination"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveMarker(type as "current" | "destination")}
              className={`px-4 py-2 rounded-lg font-medium ${
                activeMarker === type ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {type === "current" ? "Current Location" : "Route Destination"}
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
            {truckData.currentLocation && <Marker position={truckData.currentLocation.coords} label="C" />}
            {truckData.routeDestination && <Marker position={truckData.routeDestination.coords} label="D" />}
          </GoogleMap>
        </div>
        {loadingAddress && <p className="text-sm text-gray-500">Fetching address...</p>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Truck Info Fields */}
          <label>Truck Number</label>
          <input placeholder="Truck Number" name="truck_number" value={truckData.truck_number} onChange={handleChange} required />

          <label>Truck Type</label>
          <select name="truck_type" value={truckData.truck_type} onChange={handleChange} required>
            <option value="">Select Truck Type</option>
            {truckTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>

          <label>Max Weight (kg)</label>
          <input name="max_weight" type="number" value={truckData.max_weight} onChange={handleChange} required />

          <label>Current Load (kg)</label>
          <input name="current_load" type="number" value={truckData.current_load} onChange={handleChange} required />

          <label>Length (cm)</label>
          <input name="length" type="number" value={truckData.length} onChange={handleChange} required />

          <label>Width (cm)</label>
          <input name="width" type="number" value={truckData.width} onChange={handleChange} required />

          <label>Height (cm)</label>
          <input name="height" type="number" value={truckData.height} onChange={handleChange} required />

          <label>Available From</label>
          <input name="available_from" type="date" value={truckData.available_from} onChange={handleChange} required />

          <label>Available Till</label>
          <input name="available_till" type="date" value={truckData.available_till} onChange={handleChange} required />

          <label>Base Price per Km</label>
          <input name="base_price_per_km" type="number" value={truckData.base_price_per_km} onChange={handleChange} required />

          <label>Fuel Type</label>
          <select name="fuel_type" value={truckData.fuel_type} onChange={handleChange} required>
            <option value="">Select Fuel Type</option>
            {fuelTypes.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>

          <label>Insurance Valid Till</label>
          <input name="insurance_valid_till" type="date" value={truckData.insurance_valid_till} onChange={handleChange} required />

          <label>
            <input type="checkbox" name="is_refrigerated" checked={truckData.is_refrigerated} onChange={handleChange} /> Refrigerated
          </label>

          <label>
            <input type="checkbox" name="hazardous_certified" checked={truckData.hazardous_certified} onChange={handleChange} /> Hazardous Certified
          </label>

          <label>Driver Name</label>
          <input name="driver_name" value={truckData.driver_name} onChange={handleChange} required />

          <label>Driver Contact</label>
          <input name="driver_contact" type="tel" value={truckData.driver_contact} onChange={handleChange} required />

          <label>Insurance Company</label>
          <input name="insurance_company" value={truckData.insurance_company} onChange={handleChange} />

          <label>Truck Photos</label>
          <input type="file" name="truck_photos" multiple onChange={handleChange} />

          {/* Map Read-only Fields */}
          <ReadOnlyInput label="Current Lat" value={truckData.currentLocation?.coords.lat} />
          <ReadOnlyInput label="Current Lng" value={truckData.currentLocation?.coords.lng} />
          <ReadOnlyInput label="Route Destination Lat" value={truckData.routeDestination?.coords.lat} />
          <ReadOnlyInput label="Route Destination Lng" value={truckData.routeDestination?.coords.lng} />

          <ReadOnlyInput label="Current Address" value={truckData.currentLocation?.address} />
          <ReadOnlyInput label="Current City" value={truckData.currentLocation?.city} />
          <ReadOnlyInput label="Destination Address" value={truckData.routeDestination?.address} />
          <ReadOnlyInput label="Destination City" value={truckData.routeDestination?.city} />

          <div className="col-span-full flex justify-end gap-3 mt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button type="submit" disabled={!isFormValid} className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:bg-gray-300">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

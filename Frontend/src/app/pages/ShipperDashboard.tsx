import { motion } from "motion/react";
import {
  Package,
  DollarSign,
  Leaf,
  TrendingUp,
  MapPin,
  Search,
  Filter,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import KPICard from "../components/KPICard";
import AnimatedBackground from "../components/AnimatedBackground";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import NewShipmentModal from "../components/NewShipmentModal";



const shipmentsData = [
  {
    id: "SHP-2847",
    origin: "Los Angeles, CA",
    destination: "Seattle, WA",
    weight: "12,500 lbs",
    status: "In Transit",
    eta: "Feb 18, 2026",
    co2Saved: "45 kg",
  },
  {
    id: "SHP-2846",
    origin: "Chicago, IL",
    destination: "Denver, CO",
    weight: "8,200 lbs",
    status: "Matched",
    eta: "Feb 19, 2026",
    co2Saved: "32 kg",
  },
  {
    id: "SHP-2845",
    origin: "Houston, TX",
    destination: "Phoenix, AZ",
    weight: "15,700 lbs",
    status: "In Transit",
    eta: "Feb 17, 2026",
    co2Saved: "58 kg",
  },
  {
    id: "SHP-2844",
    origin: "Miami, FL",
    destination: "Atlanta, GA",
    weight: "6,800 lbs",
    status: "Delivered",
    eta: "Feb 16, 2026",
    co2Saved: "28 kg",
  },
  {
    id: "SHP-2843",
    origin: "Boston, MA",
    destination: "New York, NY",
    weight: "4,200 lbs",
    status: "Matched",
    eta: "Feb 20, 2026",
    co2Saved: "18 kg",
  },
];

const chartData = [
  { month: "Aug", shipments: 145, cost: 48000 },
  { month: "Sep", shipments: 162, cost: 52000 },
  { month: "Oct", shipments: 178, cost: 49000 },
  { month: "Nov", shipments: 195, cost: 46000 },
  { month: "Dec", shipments: 212, cost: 44000 },
  { month: "Jan", shipments: 234, cost: 41000 },
  { month: "Feb", shipments: 256, cost: 38000 },
];

export default function ShipperDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex h-screen bg-gray-50">
      <AnimatedBackground />
      <Sidebar userType="shipper" />

      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Shipper Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Welcome back, Acme Logistics</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search shipments..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#16A34A] focus:border-transparent outline-none w-64"
                />
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-[#16A34A] to-[#1E3A8A] text-white rounded-lg"
              >
                + New Shipment
              </button>
              <NewShipmentModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onSuccess={() => {
                // optionally refetch shipments
                window.location.reload();
              }}
            />
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Active Loads"
              value={256}
              change="+12.5%"
              changeType="positive"
              icon={Package}
              gradient="from-[#16A34A] to-[#1E3A8A]"
              delay={0}
            />
            <KPICard
              title="Cost Saved"
              value="$47,582"
              change="+28.3%"
              changeType="positive"
              icon={DollarSign}
              gradient="from-[#1E3A8A] to-[#16A34A]"
              delay={0.1}
            />
            <KPICard
              title="CO₂ Reduction"
              value="12,456 kg"
              change="+35.2%"
              changeType="positive"
              icon={Leaf}
              gradient="from-[#16A34A] to-emerald-400"
              delay={0.2}
            />
            <KPICard
              title="Efficiency Rate"
              value="94%"
              change="+5.8%"
              changeType="positive"
              icon={TrendingUp}
              gradient="from-[#1E3A8A] to-blue-400"
              delay={0.3}
            />
            
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Shipment Trends
                  </h3>
                  <p className="text-sm text-gray-600">Monthly overview</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm bg-[#16A34A]/10 text-[#16A34A] rounded-lg font-medium">
                    Shipments
                  </button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                    Cost
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="colorShipments"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="shipments"
                    stroke="#16A34A"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorShipments)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Map Preview Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Route Overview
                </h3>
                <MapPin className="w-5 h-5 text-[#16A34A]" />
              </div>
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-64 overflow-hidden">
                {/* Simplified map visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="100%" height="100%" className="opacity-30">
                    <defs>
                      <pattern
                        id="grid"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Route markers */}
                <div className="absolute inset-0 p-4">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.3 }}
                      className="absolute"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                      }}
                    >
                      <div className="relative">
                        <motion.div
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.4,
                          }}
                          className="absolute inset-0 w-8 h-8 bg-[#16A34A] rounded-full -translate-x-1/2 -translate-y-1/2"
                        />
                        <div className="relative w-3 h-3 bg-[#16A34A] rounded-full border-2 border-white shadow-lg -translate-x-1/2 -translate-y-1/2" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Active Routes</span>
                    <span className="font-bold text-[#16A34A]">24</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Shipment Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Recent Shipments
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Track and manage your shipments
                  </p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Shipment ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Origin → Destination
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Weight
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ETA
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      CO₂ Saved
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {shipmentsData.map((shipment, index) => (
                    <motion.tr
                      key={shipment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">
                          {shipment.id}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {shipment.origin}
                        </div>
                        <div className="text-sm text-gray-500">
                          → {shipment.destination}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {shipment.weight}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            shipment.status === "In Transit"
                              ? "bg-blue-100 text-blue-800"
                              : shipment.status === "Matched"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {shipment.status === "In Transit" && (
                            <motion.span
                              animate={{ opacity: [1, 0.3, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="mr-1.5 inline-block w-2 h-2 bg-blue-500 rounded-full"
                            />
                          )}
                          {shipment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {shipment.eta}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center text-sm font-medium text-[#16A34A]">
                          <Leaf className="w-4 h-4 mr-1" />
                          {shipment.co2Saved}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

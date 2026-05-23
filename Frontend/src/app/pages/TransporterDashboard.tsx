import { motion } from 'motion/react';
import { Truck, DollarSign, Clock, TrendingUp, MapPin, Navigation, Fuel } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import KPICard from '../components/KPICard';
import AnimatedBackground from '../components/AnimatedBackground';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import NewTruckAdding from '../components/NewTruckAdding';
const trucksData = [
  {
    id: 'TRK-101',
    driver: 'John Mitchell',
    status: 'Available',
    location: 'Denver, CO',
    capacity: '20,000 lbs',
    utilization: 0,
  },
  {
    id: 'TRK-102',
    driver: 'Sarah Chen',
    status: 'En Route',
    location: 'Salt Lake City, UT',
    capacity: '18,500 lbs',
    utilization: 85,
  },
  {
    id: 'TRK-103',
    driver: 'Michael Torres',
    status: 'Loading',
    location: 'Phoenix, AZ',
    capacity: '22,000 lbs',
    utilization: 45,
  },
  {
    id: 'TRK-104',
    driver: 'Emma Davis',
    status: 'Available',
    location: 'Las Vegas, NV',
    capacity: '19,000 lbs',
    utilization: 0,
  },
];

const tripsData = [
  {
    id: 'TRP-4521',
    route: 'Seattle → Portland',
    distance: '174 mi',
    revenue: '$1,240',
    status: 'Assigned',
    pickup: 'Today, 2:00 PM',
  },
  {
    id: 'TRP-4522',
    route: 'Denver → Salt Lake City',
    distance: '525 mi',
    revenue: '$2,850',
    status: 'In Progress',
    pickup: 'Today, 8:00 AM',
  },
  {
    id: 'TRP-4523',
    route: 'Phoenix → Los Angeles',
    distance: '373 mi',
    revenue: '$1,980',
    status: 'Assigned',
    pickup: 'Tomorrow, 6:00 AM',
  },
];

const utilizationData = [
  { week: 'Week 1', utilization: 72 },
  { week: 'Week 2', utilization: 78 },
  { week: 'Week 3', utilization: 85 },
  { week: 'Week 4', utilization: 82 },
  { week: 'Week 5', utilization: 88 },
  { week: 'Week 6', utilization: 91 },
];

export default function TransporterDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex h-screen bg-gray-50">
      <AnimatedBackground />
      <Sidebar userType="transporter" />

      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Transporter Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, Swift Transport Co.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all font-medium">
                Fleet Status
              </button>
              <button onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#1E3A8A] to-[#16A34A] text-white rounded-lg font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
                + Add Truck
              </button>
              <NewTruckAdding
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
              title="Active Trucks"
              value={24}
              change="+3 this week"
              changeType="positive"
              icon={Truck}
              gradient="from-[#1E3A8A] to-[#16A34A]"
              delay={0}
            />
            <KPICard
              title="Monthly Revenue"
              value="$84,250"
              change="+18.7%"
              changeType="positive"
              icon={DollarSign}
              gradient="from-[#16A34A] to-emerald-400"
              delay={0.1}
            />
            <KPICard
              title="Avg. Utilization"
              value="88%"
              change="+12.3%"
              changeType="positive"
              icon={TrendingUp}
              gradient="from-blue-500 to-[#1E3A8A]"
              delay={0.2}
            />
            <KPICard
              title="On-Time Rate"
              value="96%"
              change="+4.2%"
              changeType="positive"
              icon={Clock}
              gradient="from-[#16A34A] to-teal-400"
              delay={0.3}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Truck Availability Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-[#1E3A8A]/5 to-[#16A34A]/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Fleet Status</h3>
                    <p className="text-sm text-gray-600 mt-1">Real-time availability</p>
                  </div>
                  <Truck className="w-8 h-8 text-[#1E3A8A]" />
                </div>
              </div>

              <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                {trucksData.map((truck, index) => (
                  <motion.div
                    key={truck.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                    className="p-4 border border-gray-200 rounded-lg hover:border-[#16A34A] transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium text-gray-900">{truck.id}</div>
                        <div className="text-sm text-gray-600">{truck.driver}</div>
                      </div>
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          truck.status === 'Available'
                            ? 'bg-green-100 text-green-800'
                            : truck.status === 'En Route'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {truck.status === 'Available' && (
                          <span className="mr-1 inline-block w-1.5 h-1.5 bg-green-500 rounded-full" />
                        )}
                        {truck.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      {truck.location}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Capacity: {truck.capacity}</span>
                      {truck.utilization > 0 && (
                        <span className="text-[#16A34A] font-medium">
                          {truck.utilization}% loaded
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Utilization Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Fleet Utilization</h3>
                  <p className="text-sm text-gray-600">Weekly performance trends</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-[#1E3A8A] rounded"></div>
                    <span className="text-gray-600">Utilization %</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={utilizationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="week" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="utilization" fill="#1E3A8A" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Assigned Trips List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Assigned Trips</h3>
                    <p className="text-sm text-gray-600 mt-1">Current and upcoming deliveries</p>
                  </div>
                  <button className="text-sm text-[#1E3A8A] font-medium hover:text-[#1E3A8A]/80">
                    View All →
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {tripsData.map((trip, index) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                    className="p-4 border border-gray-200 rounded-lg hover:border-[#1E3A8A] hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-medium text-gray-900">{trip.id}</div>
                        <div className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                          <Navigation className="w-4 h-4 text-[#1E3A8A]" />
                          {trip.route}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          trip.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {trip.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Distance</span>
                        <div className="font-medium text-gray-900">{trip.distance}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Revenue</span>
                        <div className="font-medium text-[#16A34A]">{trip.revenue}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Pickup</span>
                        <div className="font-medium text-gray-900">{trip.pickup}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Route Preview Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Active Routes</h3>
                <MapPin className="w-5 h-5 text-[#1E3A8A]" />
              </div>
              
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-80 overflow-hidden mb-4">
                {/* Simplified map with route lines */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="100%" height="100%" className="opacity-20">
                    <defs>
                      <pattern
                        id="transportGrid"
                        width="15"
                        height="15"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 15 0 L 0 0 0 15"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#transportGrid)" />
                  </svg>
                </div>

                {/* Animated route path */}
                <svg className="absolute inset-0 w-full h-full">
                  <motion.path
                    d="M 20,200 Q 80,100 150,150 T 280,180"
                    fill="none"
                    stroke="#1E3A8A"
                    strokeWidth="3"
                    strokeDasharray="8 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.8 }}
                  />
                </svg>

                {/* Moving truck icon */}
                <motion.div
                  className="absolute"
                  initial={{ left: '10%', top: '60%' }}
                  animate={{ left: '70%', top: '55%' }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'linear',
                  }}
                >
                  <div className="bg-[#1E3A8A] text-white p-2 rounded-full shadow-lg">
                    <Truck className="w-5 h-5" />
                  </div>
                </motion.div>

                {/* Location markers */}
                <div className="absolute left-[10%] top-[60%]">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-4 h-4 bg-[#16A34A] rounded-full border-2 border-white shadow-lg"
                  />
                </div>
                <div className="absolute left-[70%] top-[55%]">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1E3A8A] rounded-full"></div>
                    <span className="text-sm text-gray-700">Active Deliveries</span>
                  </div>
                  <span className="font-bold text-[#1E3A8A]">8</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-[#16A34A]" />
                    <span className="text-sm text-gray-700">Fuel Efficiency</span>
                  </div>
                  <span className="font-bold text-[#16A34A]">7.2 MPG</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
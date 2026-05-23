import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  Brain,
  TrendingUp,
  Leaf,
  DollarSign,
  Clock,
  MapPin,
  Truck,
  Package,
  Zap,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

const matchData = {
  score: 94,
  shipper: {
    company: 'Acme Logistics',
    shipmentId: 'SHP-2847',
    origin: 'Los Angeles, CA',
    destination: 'Seattle, WA',
    weight: '12,500 lbs',
    deadline: 'Feb 18, 2026',
  },
  transporter: {
    company: 'Swift Transport Co.',
    truckId: 'TRK-102',
    driver: 'Sarah Chen',
    capacity: '18,500 lbs',
    currentLocation: 'Sacramento, CA',
  },
  scoring: {
    routeOptimization: 96,
    costEfficiency: 92,
    timeOptimization: 93,
    sustainability: 95,
    reliability: 94,
  },
  benefits: {
    costSaving: '$1,247',
    co2Reduction: '156 kg',
    timeReduction: '2.5 hrs',
    efficiency: '94%',
  },
};

const radarData = [
  { category: 'Route', value: matchData.scoring.routeOptimization },
  { category: 'Cost', value: matchData.scoring.costEfficiency },
  { category: 'Time', value: matchData.scoring.timeOptimization },
  { category: 'Eco', value: matchData.scoring.sustainability },
  { category: 'Trust', value: matchData.scoring.reliability },
];

export default function AIMatchingView() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-green-50/30">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-[#16A34A] to-[#1E3A8A] p-3 rounded-xl">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">AI Match Engine</h1>
                  <p className="text-gray-600">Intelligent Load-Truck Matching</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all font-medium">
                View History
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-[#16A34A] to-[#1E3A8A] text-white rounded-lg font-medium shadow-lg shadow-green-500/30 hover:shadow-xl transition-all flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Confirm Match
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">
        {/* AI Match Score Card - Hero Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
        >
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A]/5 via-transparent to-[#1E3A8A]/5" />
          
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#16A34A]/20 to-[#1E3A8A]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative p-8">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[#16A34A]" />
              <span className="text-sm font-medium text-gray-600">AI-Powered Recommendation</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Score Display */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-baseline gap-3"
                >
                  <motion.div
                    className="text-8xl font-bold bg-gradient-to-r from-[#16A34A] to-[#1E3A8A] bg-clip-text text-transparent"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    {matchData.score}
                  </motion.div>
                  <span className="text-3xl font-medium text-gray-400">/ 100</span>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-xl text-gray-600 mt-2"
                >
                  Match Score
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="mt-6 h-3 bg-gray-200 rounded-full overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#16A34A] to-[#1E3A8A] rounded-full relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${matchData.score}%` }}
                    transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/30"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  </motion.div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="text-sm text-gray-500 mt-3 flex items-center gap-2 justify-center lg:justify-start"
                >
                  <Zap className="w-4 h-4 text-yellow-500" />
                  Excellent Match - Highly Recommended
                </motion.p>
              </div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: DollarSign, label: 'Cost Saving', value: matchData.benefits.costSaving, color: 'from-green-500 to-emerald-500' },
                  { icon: Leaf, label: 'CO₂ Reduction', value: matchData.benefits.co2Reduction, color: 'from-[#16A34A] to-green-500' },
                  { icon: Clock, label: 'Time Saved', value: matchData.benefits.timeReduction, color: 'from-blue-500 to-[#1E3A8A]' },
                  { icon: TrendingUp, label: 'Efficiency', value: matchData.benefits.efficiency, color: 'from-[#1E3A8A] to-purple-500' },
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                    className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-3`}>
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-xs text-gray-600 mb-1">{benefit.label}</div>
                    <div className="text-xl font-bold text-gray-900">{benefit.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Match Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Shipper Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#16A34A]/10 p-3 rounded-lg">
                <Package className="w-6 h-6 text-[#16A34A]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Shipper</h3>
                <p className="text-sm text-gray-600">{matchData.shipper.company}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Shipment ID</span>
                <span className="font-medium text-gray-900">{matchData.shipper.shipmentId}</span>
              </div>
              <div className="pb-3 border-b border-gray-100">
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#16A34A] mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">Origin</div>
                    <div className="font-medium text-gray-900">{matchData.shipper.origin}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 ml-6">
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">Destination</div>
                    <div className="font-medium text-gray-900">{matchData.shipper.destination}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Weight</span>
                <span className="font-medium text-gray-900">{matchData.shipper.weight}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Deadline</span>
                <span className="font-medium text-gray-900">{matchData.shipper.deadline}</span>
              </div>
            </div>
          </motion.div>

          {/* Transporter Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#1E3A8A]/10 p-3 rounded-lg">
                <Truck className="w-6 h-6 text-[#1E3A8A]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Transporter</h3>
                <p className="text-sm text-gray-600">{matchData.transporter.company}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Truck ID</span>
                <span className="font-medium text-gray-900">{matchData.transporter.truckId}</span>
              </div>
              <div className="flex justify-between items-start pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Driver</span>
                <span className="font-medium text-gray-900">{matchData.transporter.driver}</span>
              </div>
              <div className="flex justify-between items-start pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Capacity</span>
                <span className="font-medium text-gray-900">{matchData.transporter.capacity}</span>
              </div>
              <div className="pb-3 border-b border-gray-100">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#1E3A8A] mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">Current Location</div>
                    <div className="font-medium text-gray-900">{matchData.transporter.currentLocation}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span className="text-sm font-medium text-[#16A34A]">Available Now</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Match Score Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Match Score Breakdown</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="category" stroke="#9ca3af" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" />
                    <Radar
                      name="Score"
                      dataKey="value"
                      stroke="#16A34A"
                      fill="#16A34A"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-4">
                {Object.entries(matchData.scoring).map(([key, value], index) => {
                  const labels: Record<string, { label: string; icon: any }> = {
                    routeOptimization: { label: 'Route Optimization', icon: MapPin },
                    costEfficiency: { label: 'Cost Efficiency', icon: DollarSign },
                    timeOptimization: { label: 'Time Optimization', icon: Clock },
                    sustainability: { label: 'Sustainability', icon: Leaf },
                    reliability: { label: 'Reliability Score', icon: TrendingUp },
                  };

                  const item = labels[key];
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">{item.label}</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">{value}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#16A34A] to-[#1E3A8A] rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 1, delay: 0.8 + index * 0.05 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-gradient-to-br from-[#16A34A]/5 to-[#1E3A8A]/5 rounded-xl p-6 border border-gray-200"
          >
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-[#1E3A8A]" />
              <h3 className="font-semibold text-gray-900">AI Insights</h3>
            </div>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="p-4 bg-white rounded-lg border border-green-200"
              >
                <div className="flex items-start gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm mb-1">Optimal Route</div>
                    <div className="text-xs text-gray-600">
                      This match saves 84 miles compared to alternatives
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="p-4 bg-white rounded-lg border border-blue-200"
              >
                <div className="flex items-start gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm mb-1">High Reliability</div>
                    <div className="text-xs text-gray-600">
                      Transporter has 98% on-time delivery rate
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
                className="p-4 bg-white rounded-lg border border-green-200"
              >
                <div className="flex items-start gap-2 mb-2">
                  <Leaf className="w-5 h-5 text-[#16A34A] mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm mb-1">Eco-Friendly</div>
                    <div className="text-xs text-gray-600">
                      156kg CO₂ reduction vs. standard routing
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="p-4 bg-white rounded-lg border border-amber-200"
              >
                <div className="flex items-start gap-2 mb-2">
                  <Zap className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm mb-1">Time Sensitive</div>
                    <div className="text-xs text-gray-600">
                      Recommended to confirm within 2 hours
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Route Overlap Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Route Overlap Visualization</h3>
          
          <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-96 overflow-hidden">
            {/* Map background grid */}
            <div className="absolute inset-0">
              <svg width="100%" height="100%" className="opacity-20">
                <defs>
                  <pattern id="aiGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E3A8A" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#aiGrid)" />
              </svg>
            </div>

            {/* Route paths */}
            <svg className="absolute inset-0 w-full h-full">
              {/* Shipper route */}
              <motion.path
                d="M 50,300 Q 200,200 400,180 T 750,200"
                fill="none"
                stroke="#16A34A"
                strokeWidth="4"
                strokeDasharray="0"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 2, delay: 0.9 }}
              />
              
              {/* Transporter route */}
              <motion.path
                d="M 150,320 Q 250,210 400,180 T 750,200"
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="4"
                strokeDasharray="8 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 2, delay: 1.1 }}
              />
              
              {/* Overlap highlight */}
              <motion.path
                d="M 400,180 T 750,200"
                fill="none"
                stroke="#16A34A"
                strokeWidth="8"
                strokeOpacity="0.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 1.3 }}
              />
            </svg>

            {/* Location markers */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="absolute left-[50px] top-[300px] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-12 h-12 bg-[#16A34A] rounded-full"
                />
                <div className="relative bg-[#16A34A] text-white p-3 rounded-full border-4 border-white shadow-lg">
                  <Package className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-lg shadow-md border border-gray-200 text-sm font-medium">
                Los Angeles
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute left-[150px] top-[320px] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="absolute inset-0 w-12 h-12 bg-[#1E3A8A] rounded-full"
                />
                <div className="relative bg-[#1E3A8A] text-white p-3 rounded-full border-4 border-white shadow-lg">
                  <Truck className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-lg shadow-md border border-gray-200 text-sm font-medium">
                Sacramento
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="absolute left-[750px] top-[200px] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="absolute inset-0 w-12 h-12 bg-red-500 rounded-full"
                />
                <div className="relative bg-red-500 text-white p-3 rounded-full border-4 border-white shadow-lg">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-lg shadow-md border border-gray-200 text-sm font-medium">
                Seattle
              </div>
            </motion.div>

            {/* Route overlap label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7 }}
              className="absolute left-[575px] top-[150px] bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-gray-200"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#16A34A] rounded-full" />
                <span className="text-sm font-medium text-gray-900">96% Route Overlap</span>
              </div>
            </motion.div>

            {/* Legend */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 border border-gray-200 shadow-lg">
              <div className="flex items-center justify-around text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-1 bg-[#16A34A]" />
                  <span className="text-gray-700">Shipper Route</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-1 bg-[#1E3A8A] border-dashed border-2 border-[#1E3A8A]" style={{ borderStyle: 'dashed' }} />
                  <span className="text-gray-700">Truck Current Path</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-2 bg-[#16A34A] opacity-30 rounded" />
                  <span className="text-gray-700">Overlap (456 mi)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

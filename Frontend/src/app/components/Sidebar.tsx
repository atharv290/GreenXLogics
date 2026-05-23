import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  Settings,
  Bell,
  LogOut,
  Leaf,
  Truck,
  Network,
} from 'lucide-react';

interface SidebarProps {
  userType: 'shipper' | 'transporter';
}

export default function Sidebar({ userType }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const shipperMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/shipper' },
    { icon: Package, label: 'Shipments', path: '/shipper/shipments' },
    { icon: TrendingUp, label: 'Analytics', path: '/shipper/analytics' },
    { icon: Network, label: 'AI Matching', path: '/ai-matching' },
    { icon: Settings, label: 'Settings', path: '/shipper/settings' },
  ];

  const transporterMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/transporter' },
    { icon: Truck, label: 'Fleet', path: '/transporter/trucks' },
    { icon: TrendingUp, label: 'Analytics', path: '/transporter/analytics' },
    { icon: Network, label: 'AI Matching', path: '/ai-matching' },
    { icon: Settings, label: 'Settings', path: '/transporter/settings' },
  ];

  const menuItems = userType === 'shipper' ? shipperMenuItems : transporterMenuItems;

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#16A34A] to-[#1E3A8A] p-2 rounded-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">GreenLogix</h1>
            <p className="text-xs text-gray-500 capitalize">{userType} Portal</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative ${
                isActive
                  ? 'bg-gradient-to-r from-[#16A34A]/10 to-[#1E3A8A]/10 text-[#16A34A]'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-[#16A34A] rounded-r"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-all">
          <Bell className="w-5 h-5" />
          <span className="font-medium">Notifications</span>
          <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            3
          </span>
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

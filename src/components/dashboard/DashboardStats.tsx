import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Building2,
  Users,
  FileText,
  IndianRupee,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export const DashboardStats: React.FC = () => {
  const { user } = useAuth();
  const { properties, clients, documents, transactions } = useData();

  const getStatsForRole = () => {
    switch (user?.role) {
      case 'lawyer':
        return [
          {
            title: 'Active Cases',
            value: '24',
            change: '+12%',
            trend: 'up',
            icon: FileText,
            color: 'blue',
          },
          {
            title: 'Compliance Score',
            value: '94%',
            change: '+2%',
            trend: 'up',
            icon: TrendingUp,
            color: 'emerald',
          },
          {
            title: 'Documents Processed',
            value: documents.length.toString(),
            change: '+8%',
            trend: 'up',
            icon: FileText,
            color: 'orange',
          },
          {
            title: 'Revenue This Month',
            value: '₹2.4L',
            change: '+15%',
            trend: 'up',
            icon: IndianRupee,
            color: 'purple',
          },
        ];
      case 'builder':
        return [
          {
            title: 'Active Projects',
            value: '8',
            change: '+2',
            trend: 'up',
            icon: Building2,
            color: 'blue',
          },
          {
            title: 'Properties Listed',
            value: properties.length.toString(),
            change: '+5%',
            trend: 'up',
            icon: Building2,
            color: 'emerald',
          },
          {
            title: 'Sales This Month',
            value: '₹4.2Cr',
            change: '+23%',
            trend: 'up',
            icon: IndianRupee,
            color: 'orange',
          },
          {
            title: 'FSI Utilization',
            value: '78%',
            change: '+3%',
            trend: 'up',
            icon: TrendingUp,
            color: 'purple',
          },
        ];
      case 'agent':
        return [
          {
            title: 'Active Clients',
            value: clients.length.toString(),
            change: '+6',
            trend: 'up',
            icon: Users,
            color: 'blue',
          },
          {
            title: 'Properties Shown',
            value: '18',
            change: '+4',
            trend: 'up',
            icon: Building2,
            color: 'emerald',
          },
          {
            title: 'Commission Earned',
            value: '₹1.8L',
            change: '+12%',
            trend: 'up',
            icon: IndianRupee,
            color: 'orange',
          },
          {
            title: 'Conversion Rate',
            value: '24%',
            change: '+3%',
            trend: 'up',
            icon: TrendingUp,
            color: 'purple',
          },
        ];
      default:
        return [
          {
            title: 'Saved Properties',
            value: '12',
            change: '+3',
            trend: 'up',
            icon: Building2,
            color: 'blue',
          },
          {
            title: 'Bookings Made',
            value: '5',
            change: '+2',
            trend: 'up',
            icon: Users,
            color: 'emerald',
          },
          {
            title: 'Documents',
            value: '8',
            change: '+1',
            trend: 'up',
            icon: FileText,
            color: 'orange',
          },
          {
            title: 'Total Spent',
            value: '₹45L',
            change: '0%',
            trend: 'neutral',
            icon: IndianRupee,
            color: 'purple',
          },
        ];
    }
  };

  const stats = getStatsForRole();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:shadow-lg transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${
                stat.color === 'blue'
                  ? 'from-blue-500 to-blue-600'
                  : stat.color === 'emerald'
                  ? 'from-emerald-500 to-emerald-600'
                  : stat.color === 'orange'
                  ? 'from-orange-500 to-orange-600'
                  : 'from-purple-500 to-purple-600'
              }`}
            >
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center space-x-1">
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              ) : stat.trend === 'down' ? (
                <TrendingDown className="w-4 h-4 text-red-500" />
              ) : null}
              <span
                className={`text-sm font-medium ${
                  stat.trend === 'up'
                    ? 'text-emerald-600'
                    : stat.trend === 'down'
                    ? 'text-red-600'
                    : 'text-gray-500'
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-gray-600 text-sm">{stat.title}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
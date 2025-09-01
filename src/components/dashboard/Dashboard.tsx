import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { DashboardStats } from './DashboardStats';
import { PropertyChart } from './PropertyChart';
import { RecentActivity } from './RecentActivity';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    else if (hour >= 17) greeting = 'Good evening';

    return `${greeting}, ${user?.name}!`;
  };

  const getRoleSpecificMessage = () => {
    switch (user?.role) {
      case 'lawyer':
        return 'Review your active cases and compliance dashboard';
      case 'builder':
        return 'Monitor your projects and track sales performance';
      case 'agent':
        return 'Manage your clients and property bookings';
      case 'client':
        return 'Explore properties and track your applications';
      default:
        return 'Welcome to your dashboard';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 via-blue-700 to-emerald-600 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">{getWelcomeMessage()}</h1>
        <p className="text-blue-100 text-lg">{getRoleSpecificMessage()}</p>
        <div className="mt-6 flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium hover:bg-white/30 transition-all"
          >
            Quick Actions
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white/30 text-white px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition-all"
          >
            View Reports
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <DashboardStats />

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <PropertyChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {user?.role === 'lawyer' && [
            { title: 'New Case', desc: 'Create case file', color: 'blue' },
            { title: 'Review Docs', desc: 'Pending reviews', color: 'emerald' },
            { title: 'Compliance Check', desc: 'Run analysis', color: 'orange' },
            { title: 'Generate Report', desc: 'Legal summary', color: 'purple' },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl text-left transition-all bg-gradient-to-br ${
                action.color === 'blue'
                  ? 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200'
                  : action.color === 'emerald'
                  ? 'from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200'
                  : action.color === 'orange'
                  ? 'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200'
                  : 'from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200'
              }`}
            >
              <h3 className="font-medium text-gray-900">{action.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{action.desc}</p>
            </motion.button>
          ))}

          {user?.role === 'builder' && [
            { title: 'Add Property', desc: 'List new property', color: 'blue' },
            { title: 'FSI Calculator', desc: 'Check compliance', color: 'emerald' },
            { title: 'Sales Report', desc: 'View analytics', color: 'orange' },
            { title: 'Project Update', desc: 'Update status', color: 'purple' },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl text-left transition-all bg-gradient-to-br ${
                action.color === 'blue'
                  ? 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200'
                  : action.color === 'emerald'
                  ? 'from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200'
                  : action.color === 'orange'
                  ? 'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200'
                  : 'from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200'
              }`}
            >
              <h3 className="font-medium text-gray-900">{action.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{action.desc}</p>
            </motion.button>
          ))}

          {user?.role === 'agent' && [
            { title: 'Add Client', desc: 'Register new client', color: 'blue' },
            { title: 'Schedule Visit', desc: 'Book property tour', color: 'emerald' },
            { title: 'Track Leads', desc: 'Follow up leads', color: 'orange' },
            { title: 'Commission Report', desc: 'View earnings', color: 'purple' },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl text-left transition-all bg-gradient-to-br ${
                action.color === 'blue'
                  ? 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200'
                  : action.color === 'emerald'
                  ? 'from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200'
                  : action.color === 'orange'
                  ? 'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200'
                  : 'from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200'
              }`}
            >
              <h3 className="font-medium text-gray-900">{action.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{action.desc}</p>
            </motion.button>
          ))}

          {user?.role === 'client' && [
            { title: 'Browse Properties', desc: 'Find your home', color: 'blue' },
            { title: 'My Bookings', desc: 'View scheduled visits', color: 'emerald' },
            { title: 'Upload Documents', desc: 'Share documents', color: 'orange' },
            { title: 'Payment Status', desc: 'Track payments', color: 'purple' },
          ].map((action, index) => (
            <motion.button
              key={action.title}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-xl text-left transition-all bg-gradient-to-br ${
                action.color === 'blue'
                  ? 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200'
                  : action.color === 'emerald'
                  ? 'from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200'
                  : action.color === 'orange'
                  ? 'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200'
                  : 'from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200'
              }`}
            >
              <h3 className="font-medium text-gray-900">{action.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{action.desc}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
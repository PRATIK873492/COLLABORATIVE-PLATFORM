import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  FileText,
  Building2,
  Users,
  CreditCard,
  Clock,
} from 'lucide-react';

interface Activity {
  id: string;
  type: 'document' | 'property' | 'client' | 'payment';
  title: string;
  description: string;
  timestamp: Date;
  user: string;
}

const sampleActivities: Activity[] = [
  {
    id: '1',
    type: 'document',
    title: 'Sale Deed Approved',
    description: 'Property ABC123 sale deed has been approved by legal team',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    user: 'Adv. Sharma',
  },
  {
    id: '2',
    type: 'property',
    title: 'New Property Listed',
    description: '3BHK apartment in Bandra West added to inventory',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    user: 'Rajesh Builder',
  },
  {
    id: '3',
    type: 'client',
    title: 'Client Registration',
    description: 'Priya Sharma registered as new client',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    user: 'Agent Kumar',
  },
  {
    id: '4',
    type: 'payment',
    title: 'Payment Received',
    description: 'Booking amount ₹5,00,000 received for Property DEF456',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    user: 'Finance Team',
  },
];

export const RecentActivity: React.FC = () => {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'document':
        return FileText;
      case 'property':
        return Building2;
      case 'client':
        return Users;
      case 'payment':
        return CreditCard;
      default:
        return Clock;
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'document':
        return 'blue';
      case 'property':
        return 'emerald';
      case 'client':
        return 'orange';
      case 'payment':
        return 'purple';
      default:
        return 'gray';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
      
      <div className="space-y-4">
        {sampleActivities.map((activity, index) => {
          const Icon = getActivityIcon(activity.type);
          const color = getActivityColor(activity.type);
          
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-r ${
                  color === 'blue'
                    ? 'from-blue-500 to-blue-600'
                    : color === 'emerald'
                    ? 'from-emerald-500 to-emerald-600'
                    : color === 'orange'
                    ? 'from-orange-500 to-orange-600'
                    : 'from-purple-500 to-purple-600'
                }`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{activity.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">by {activity.user}</span>
                  <span className="text-xs text-gray-500">
                    {format(activity.timestamp, 'h:mm a')}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-center text-blue-600 font-medium text-sm hover:text-blue-800 transition-colors">
        View All Activity
      </button>
    </motion.div>
  );
};
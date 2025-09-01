import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Dashboard } from '../dashboard/Dashboard';
import { PropertyList } from '../properties/PropertyList';
import { PropertyValuation } from '../calculators/PropertyValuation';
import { FSICalculator } from '../calculators/FSICalculator';
import { ClientList } from '../clients/ClientList';
import { DocumentManager } from '../documents/DocumentManager';
import { useAuth } from '../../context/AuthContext';

export const MainLayout: React.FC = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <PropertyList />;
      case 'clients':
        return <ClientList />;
      case 'documents':
        return <DocumentManager />;
      case 'fsi-calculator':
        return <FSICalculator />;
      case 'valuation':
        return <PropertyValuation />;
      case 'analytics':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Advanced analytics dashboard coming soon...</p>
            </div>
          </motion.div>
        );
      case 'messages':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Messages & Communication</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Integrated messaging system coming soon...</p>
            </div>
          </motion.div>
        );
      case 'bookings':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Bookings & Appointments</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Booking management system coming soon...</p>
            </div>
          </motion.div>
        );
      case 'transactions':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Transactions & Payments</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Transaction management coming soon...</p>
            </div>
          </motion.div>
        );
      case 'compliance':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Compliance & Legal Analytics</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Compliance tracking system coming soon...</p>
            </div>
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Project Management</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Project management dashboard coming soon...</p>
            </div>
          </motion.div>
        );
      case 'payments':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-gray-900">Payment History</h1>
            <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center">
              <p className="text-gray-600">Payment tracking coming soon...</p>
            </div>
          </motion.div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="absolute left-0 top-0 h-full"
            >
              <Sidebar
                activeSection={activeSection}
                setActiveSection={(section) => {
                  setActiveSection(section);
                  setIsMobileMenuOpen(false);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          isMobileMenuOpen={isMobileMenuOpen}
        />
        
        <main className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
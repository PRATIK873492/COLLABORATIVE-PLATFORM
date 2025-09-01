import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  Home,
  Square,
  Layers,
  IndianRupee,
  TrendingUp,
  Info,
} from 'lucide-react';

interface ValuationData {
  carpetArea: number;
  buildupArea: number;
  ratePerSqft: number;
  floor: number;
  totalFloors: number;
  propertyType: 'apartment' | 'villa' | 'plot' | 'commercial';
  location: string;
  age: number;
}

interface CalculationResult {
  baseValue: number;
  floorPremium: number;
  locationPremium: number;
  agePenalty: number;
  finalValue: number;
  stampDuty: number;
  registrationFee: number;
  totalCost: number;
}

export const PropertyValuation: React.FC = () => {
  const [valuationData, setValuationData] = useState<ValuationData>({
    carpetArea: 1000,
    buildupArea: 1200,
    ratePerSqft: 8000,
    floor: 5,
    totalFloors: 15,
    propertyType: 'apartment',
    location: 'mumbai',
    age: 0,
  });

  const [result, setResult] = useState<CalculationResult | null>(null);

  const locationPremiums: { [key: string]: number } = {
    mumbai: 1.5,
    delhi: 1.3,
    bangalore: 1.2,
    pune: 1.1,
    hyderabad: 1.0,
    chennai: 1.0,
  };

  const calculateValuation = () => {
    const { carpetArea, ratePerSqft, floor, totalFloors, propertyType, location, age } = valuationData;
    
    // Base value calculation
    const baseValue = carpetArea * ratePerSqft;
    
    // Floor premium (higher floors get premium, but penalize very high floors)
    let floorPremiumRate = 0;
    if (propertyType === 'apartment') {
      if (floor >= 3 && floor <= 8) {
        floorPremiumRate = 0.02 * (floor - 2); // 2% per floor above 2nd
      } else if (floor > 8) {
        floorPremiumRate = 0.12 - 0.01 * (floor - 8); // Diminishing returns for very high floors
      }
    }
    const floorPremium = baseValue * floorPremiumRate;
    
    // Location premium
    const locationPremiumRate = (locationPremiums[location] || 1.0) - 1;
    const locationPremium = baseValue * locationPremiumRate;
    
    // Age penalty (property depreciation)
    const agePenaltyRate = Math.min(age * 0.01, 0.15); // Max 15% penalty
    const agePenalty = baseValue * agePenaltyRate;
    
    // Final property value
    const finalValue = baseValue + floorPremium + locationPremium - agePenalty;
    
    // Stamp duty calculation (varies by state, using Maharashtra rates)
    const stampDutyRate = 0.05; // 5% for properties above ₹30L
    const stampDuty = finalValue * stampDutyRate;
    
    // Registration fee (1% of property value, capped at ₹30,000)
    const registrationFee = Math.min(finalValue * 0.01, 30000);
    
    const totalCost = finalValue + stampDuty + registrationFee;
    
    setResult({
      baseValue,
      floorPremium,
      locationPremium,
      agePenalty,
      finalValue,
      stampDuty,
      registrationFee,
      totalCost,
    });
  };

  useEffect(() => {
    calculateValuation();
  }, [valuationData]);

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)}Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)}L`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Property Valuation Calculator</h1>
        <div className="flex items-center space-x-2 text-blue-600">
          <Info className="w-5 h-5" />
          <span className="text-sm font-medium">AI-Powered Valuation</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <Calculator className="w-6 h-6 text-blue-600" />
            <span>Property Details</span>
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Carpet Area (sq ft)
                </label>
                <input
                  type="number"
                  value={valuationData.carpetArea}
                  onChange={(e) =>
                    setValuationData({ ...valuationData, carpetArea: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Buildup Area (sq ft)
                </label>
                <input
                  type="number"
                  value={valuationData.buildupArea}
                  onChange={(e) =>
                    setValuationData({ ...valuationData, buildupArea: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rate per sq ft (₹)
              </label>
              <input
                type="number"
                value={valuationData.ratePerSqft}
                onChange={(e) =>
                  setValuationData({ ...valuationData, ratePerSqft: Number(e.target.value) })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Floor Number
                </label>
                <input
                  type="number"
                  value={valuationData.floor}
                  onChange={(e) =>
                    setValuationData({ ...valuationData, floor: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Floors
                </label>
                <input
                  type="number"
                  value={valuationData.totalFloors}
                  onChange={(e) =>
                    setValuationData({ ...valuationData, totalFloors: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Type
              </label>
              <select
                value={valuationData.propertyType}
                onChange={(e) =>
                  setValuationData({
                    ...valuationData,
                    propertyType: e.target.value as ValuationData['propertyType'],
                  })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="plot">Plot</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                value={valuationData.location}
                onChange={(e) =>
                  setValuationData({ ...valuationData, location: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="bangalore">Bangalore</option>
                <option value="pune">Pune</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="chennai">Chennai</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Age (years)
              </label>
              <input
                type="number"
                value={valuationData.age}
                onChange={(e) =>
                  setValuationData({ ...valuationData, age: Number(e.target.value) })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
            <span>Valuation Results</span>
          </h2>

          {result && (
            <div className="space-y-6">
              {/* Main Valuation */}
              <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl p-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Estimated Property Value</p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                    {formatCurrency(result.finalValue)}
                  </p>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Valuation Breakdown</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Base Value</span>
                    <span className="font-medium">{formatCurrency(result.baseValue)}</span>
                  </div>
                  
                  {result.floorPremium > 0 && (
                    <div className="flex justify-between items-center py-2 text-emerald-600">
                      <span>Floor Premium</span>
                      <span className="font-medium">+{formatCurrency(result.floorPremium)}</span>
                    </div>
                  )}
                  
                  {result.locationPremium > 0 && (
                    <div className="flex justify-between items-center py-2 text-emerald-600">
                      <span>Location Premium</span>
                      <span className="font-medium">+{formatCurrency(result.locationPremium)}</span>
                    </div>
                  )}
                  
                  {result.agePenalty > 0 && (
                    <div className="flex justify-between items-center py-2 text-red-600">
                      <span>Age Depreciation</span>
                      <span className="font-medium">-{formatCurrency(result.agePenalty)}</span>
                    </div>
                  )}
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center py-2 font-semibold text-lg">
                      <span>Property Value</span>
                      <span>{formatCurrency(result.finalValue)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Costs */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Additional Costs</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Stamp Duty (5%)</span>
                    <span className="font-medium">{formatCurrency(result.stampDuty)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Registration Fee</span>
                    <span className="font-medium">{formatCurrency(result.registrationFee)}</span>
                  </div>
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center py-2 font-bold text-xl text-blue-600">
                      <span>Total Investment</span>
                      <span>{formatCurrency(result.totalCost)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-3 px-4 rounded-xl font-medium"
                >
                  Generate Report
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Save Calculation
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
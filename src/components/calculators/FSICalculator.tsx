import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building,
  Square,
  Layers,
  Calculator,
  AlertTriangle,
  CheckCircle,
  Info,
} from 'lucide-react';

interface FSIData {
  plotArea: number;
  builtupArea: number;
  zoneType: 'residential' | 'commercial' | 'mixed';
  roadWidth: number;
  location: string;
  existingStructure: boolean;
  proposedFloors: number;
}

interface FSIResult {
  permittedFSI: number;
  currentFSI: number;
  availableFSI: number;
  maxBuildupArea: number;
  complianceStatus: 'compliant' | 'non-compliant' | 'at-limit';
  recommendations: string[];
}

export const FSICalculator: React.FC = () => {
  const [fsiData, setFSIData] = useState<FSIData>({
    plotArea: 1000,
    builtupArea: 2000,
    zoneType: 'residential',
    roadWidth: 12,
    location: 'mumbai',
    existingStructure: false,
    proposedFloors: 4,
  });

  const [result, setResult] = useState<FSIResult | null>(null);

  const calculateFSI = () => {
    const { plotArea, builtupArea, zoneType, roadWidth, location } = fsiData;

    // Base FSI calculation based on zone type and road width
    let baseFSI = 1.0;
    
    if (zoneType === 'residential') {
      if (roadWidth >= 12) baseFSI = 1.33;
      else if (roadWidth >= 9) baseFSI = 1.2;
      else baseFSI = 1.0;
    } else if (zoneType === 'commercial') {
      if (roadWidth >= 12) baseFSI = 2.0;
      else if (roadWidth >= 9) baseFSI = 1.5;
      else baseFSI = 1.2;
    } else { // mixed
      baseFSI = 1.5;
    }

    // Location multiplier (metropolitan cities often have higher FSI)
    const locationMultipliers: { [key: string]: number } = {
      mumbai: 1.1,
      delhi: 1.0,
      bangalore: 0.9,
      pune: 0.9,
      hyderabad: 0.8,
    };

    const permittedFSI = baseFSI * (locationMultipliers[location] || 1.0);
    const currentFSI = builtupArea / plotArea;
    const availableFSI = Math.max(0, permittedFSI - currentFSI);
    const maxBuildupArea = plotArea * permittedFSI;

    let complianceStatus: FSIResult['complianceStatus'];
    const recommendations: string[] = [];

    if (currentFSI <= permittedFSI * 0.95) {
      complianceStatus = 'compliant';
      recommendations.push('You have additional FSI available for future development');
      if (availableFSI > 0.2) {
        recommendations.push('Consider adding commercial spaces to maximize FSI utilization');
      }
    } else if (currentFSI <= permittedFSI) {
      complianceStatus = 'at-limit';
      recommendations.push('FSI utilization is at maximum permitted limit');
      recommendations.push('Any future modifications require careful planning');
    } else {
      complianceStatus = 'non-compliant';
      recommendations.push('Current buildup exceeds permitted FSI');
      recommendations.push('Immediate action required to ensure compliance');
      recommendations.push('Consider reducing buildup area or applying for additional FSI');
    }

    setResult({
      permittedFSI,
      currentFSI,
      availableFSI,
      maxBuildupArea,
      complianceStatus,
      recommendations,
    });
  };

  React.useEffect(() => {
    calculateFSI();
  }, [fsiData]);

  const getComplianceColor = (status: FSIResult['complianceStatus']) => {
    switch (status) {
      case 'compliant':
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'at-limit':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'non-compliant':
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  const getComplianceIcon = (status: FSIResult['complianceStatus']) => {
    switch (status) {
      case 'compliant':
        return CheckCircle;
      case 'at-limit':
        return AlertTriangle;
      case 'non-compliant':
        return AlertTriangle;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">FSI Calculator</h1>
        <div className="flex items-center space-x-2 text-blue-600">
          <Info className="w-5 h-5" />
          <span className="text-sm font-medium">Floor Space Index Calculator</span>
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
            <Building className="w-6 h-6 text-blue-600" />
            <span>Project Details</span>
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plot Area (sq ft)
                </label>
                <input
                  type="number"
                  value={fsiData.plotArea}
                  onChange={(e) =>
                    setFSIData({ ...fsiData, plotArea: Number(e.target.value) })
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
                  value={fsiData.builtupArea}
                  onChange={(e) =>
                    setFSIData({ ...fsiData, builtupArea: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zone Type
              </label>
              <select
                value={fsiData.zoneType}
                onChange={(e) =>
                  setFSIData({
                    ...fsiData,
                    zoneType: e.target.value as FSIData['zoneType'],
                  })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="mixed">Mixed Use</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Road Width (meters)
                </label>
                <input
                  type="number"
                  value={fsiData.roadWidth}
                  onChange={(e) =>
                    setFSIData({ ...fsiData, roadWidth: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Proposed Floors
                </label>
                <input
                  type="number"
                  value={fsiData.proposedFloors}
                  onChange={(e) =>
                    setFSIData({ ...fsiData, proposedFloors: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                value={fsiData.location}
                onChange={(e) => setFSIData({ ...fsiData, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="bangalore">Bangalore</option>
                <option value="pune">Pune</option>
                <option value="hyderabad">Hyderabad</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="existingStructure"
                checked={fsiData.existingStructure}
                onChange={(e) =>
                  setFSIData({ ...fsiData, existingStructure: e.target.checked })
                }
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="existingStructure" className="text-sm text-gray-700">
                Existing structure on plot
              </label>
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
            <Calculator className="w-6 h-6 text-emerald-600" />
            <span>FSI Analysis</span>
          </h2>

          {result && (
            <div className="space-y-6">
              {/* Compliance Status */}
              <div
                className={`border rounded-xl p-4 ${getComplianceColor(result.complianceStatus)}`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  {React.createElement(getComplianceIcon(result.complianceStatus), {
                    className: 'w-5 h-5',
                  })}
                  <span className="font-semibold capitalize">
                    {result.complianceStatus.replace('-', ' ')}
                  </span>
                </div>
                <p className="text-sm">
                  Current FSI: {result.currentFSI.toFixed(2)} | Permitted: {result.permittedFSI.toFixed(2)}
                </p>
              </div>

              {/* FSI Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Layers className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">{result.permittedFSI.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">Permitted FSI</p>
                </div>
                <div className="text-center p-4 bg-emerald-50 rounded-xl">
                  <Square className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-emerald-600">{result.availableFSI.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">Available FSI</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Current Buildup Area</span>
                  <span className="font-medium">{fsiData.builtupArea.toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Maximum Permitted Area</span>
                  <span className="font-medium">{Math.floor(result.maxBuildupArea).toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Additional Area Possible</span>
                  <span className="font-medium text-emerald-600">
                    {Math.max(0, Math.floor(result.maxBuildupArea - fsiData.builtupArea)).toLocaleString()} sq ft
                  </span>
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Recommendations</h3>
                {result.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-2 p-3 bg-gray-50 rounded-lg">
                    <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{recommendation}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-3 px-4 rounded-xl font-medium"
                >
                  Generate Compliance Report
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
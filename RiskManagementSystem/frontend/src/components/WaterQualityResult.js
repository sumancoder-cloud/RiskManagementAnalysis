import React from 'react';
import { motion } from 'framer-motion';

const WaterQualityResult = ({ result, loading }) => {
  // Risk level configurations
  const riskConfig = {
    0: {
      label: 'Good',
      color: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-400',
      icon: '✅',
      message: 'Water quality is excellent and safe for consumption!',
      emoji: '💚'
    },
    1: {
      label: 'Satisfactory',
      color: 'from-lime-400 to-green-500',
      bgColor: 'bg-lime-500/20',
      textColor: 'text-lime-400',
      icon: '✔️',
      message: 'Water quality is acceptable for most uses.',
      emoji: '💛'
    },
    2: {
      label: 'Moderate',
      color: 'from-yellow-400 to-orange-400',
      bgColor: 'bg-yellow-500/20',
      textColor: 'text-yellow-400',
      icon: '⚠️',
      message: 'Water quality requires monitoring and treatment.',
      emoji: '🧡'
    },
    3: {
      label: 'Poor',
      color: 'from-orange-400 to-red-500',
      bgColor: 'bg-orange-500/20',
      textColor: 'text-orange-400',
      icon: '⚠️',
      message: 'Water quality is poor. Treatment recommended before use.',
      emoji: '🧡'
    },
    4: {
      label: 'Very Poor',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/20',
      textColor: 'text-red-400',
      icon: '❌',
      message: 'Water quality is very poor. Not safe for consumption!',
      emoji: '❤️'
    },
    5: {
      label: 'Severe',
      color: 'from-purple-600 to-red-600',
      bgColor: 'bg-purple-500/20',
      textColor: 'text-purple-400',
      icon: '🚫',
      message: 'Critical water contamination! Immediate action required!',
      emoji: '💜'
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-6xl mb-4"
          >
            💧
          </motion.div>
          <p className="text-white text-xl font-semibold">Analyzing water quality...</p>
        </div>
      </motion.div>
    );
  }

  if (!result) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
      >
        <div className="text-center">
          <div className="text-6xl mb-4">💧</div>
          <h3 className="text-2xl font-bold text-white mb-3">Water Quality Results</h3>
          <p className="text-white/70">
            Fill in the water quality parameters to get the analysis results.
          </p>
        </div>
      </motion.div>
    );
  }

  const risk = riskConfig[result.risk_level] || riskConfig[2];

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
    >
      {/* Risk Level Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`bg-gradient-to-r ${risk.color} rounded-2xl p-6 mb-6 text-center shadow-xl`}
      >
        <div className="text-6xl mb-3">{risk.icon}</div>
        <h3 className="text-4xl font-extrabold text-white mb-2">
          {risk.label}
        </h3>
        <p className="text-white/90 text-lg font-medium">
          Water Quality Level: {result.risk_level}
        </p>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`${risk.bgColor} border border-white/20 rounded-xl p-4 mb-6`}
      >
        <p className={`${risk.textColor} font-semibold text-center text-lg flex items-center justify-center gap-2`}>
          <span>{risk.emoji}</span>
          {risk.message}
        </p>
      </motion.div>

      {/* Confidence Score */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 rounded-xl p-4 mb-6"
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/90 font-semibold">Prediction Confidence</span>
          <span className="text-white font-bold">{(result.confidence * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${result.confidence * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-full bg-gradient-to-r ${risk.color} rounded-full`}
          />
        </div>
      </motion.div>

      {/* Location & Year Info */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <div className="bg-white/10 rounded-xl p-4">
          <div className="text-white/70 text-sm mb-1">📍 Location</div>
          <div className="text-white font-bold text-lg">{result.state || 'Unknown'}</div>
        </div>
        <div className="bg-white/10 rounded-xl p-4">
          <div className="text-white/70 text-sm mb-1">📅 Year</div>
          <div className="text-white font-bold text-lg">{result.year || '2023'}</div>
        </div>
      </motion.div>

      {/* Key Parameters */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white/10 rounded-xl p-4"
      >
        <h4 className="text-white font-bold mb-3 flex items-center gap-2">
          <span>📊</span>
          Key Water Quality Parameters
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">pH Level</div>
            <div className="text-white font-bold">{result.parameters?.ph || 'N/A'}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">TDS (mg/L)</div>
            <div className="text-white font-bold">{result.parameters?.tds || 'N/A'}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">BOD (mg/L)</div>
            <div className="text-white font-bold">{result.parameters?.bod || 'N/A'}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">Turbidity (NTU)</div>
            <div className="text-white font-bold">{result.parameters?.turbidity || 'N/A'}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">DO (mg/L)</div>
            <div className="text-white font-bold">{result.parameters?.dissolved_oxygen || 'N/A'}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-white/70 text-sm">Total Coliform</div>
            <div className="text-white font-bold">{result.parameters?.total_coliform || 'N/A'}</div>
          </div>
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 bg-blue-500/20 border border-blue-400/30 rounded-xl p-4"
      >
        <h4 className="text-blue-300 font-bold mb-2 flex items-center gap-2">
          <span>💡</span>
          Recommendations
        </h4>
        <ul className="text-white/80 text-sm space-y-1">
          {result.risk_level >= 4 && (
            <>
              <li>• Do not consume water without proper treatment</li>
              <li>• Contact water quality authorities immediately</li>
              <li>• Install advanced filtration systems</li>
            </>
          )}
          {result.risk_level === 3 && (
            <>
              <li>• Boil water before consumption</li>
              <li>• Use water purification tablets</li>
              <li>• Monitor water quality regularly</li>
            </>
          )}
          {result.risk_level === 2 && (
            <>
              <li>• Consider basic water filtration</li>
              <li>• Monitor pH and TDS levels</li>
              <li>• Regular water testing recommended</li>
            </>
          )}
          {result.risk_level <= 1 && (
            <>
              <li>• Water quality is within safe limits</li>
              <li>• Continue regular monitoring</li>
              <li>• Maintain water source cleanliness</li>
            </>
          )}
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default WaterQualityResult;

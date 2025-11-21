import React from 'react';
import { motion } from 'framer-motion';

const ResultCard = ({ result, loading }) => {
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl h-full flex flex-col items-center justify-center"
      >
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
        <p className="text-white text-xl font-semibold">Analyzing air quality...</p>
      </motion.div>
    );
  }

  if (!result) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl h-full flex flex-col items-center justify-center text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="text-7xl mb-6"
        >
        🎯
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Predict</h3>
        <p className="text-white/80 text-lg">
          Fill in the form and click "Predict Risk Level" to get AI-powered environmental risk analysis.
        </p>
      </motion.div>
    );
  }

  const getRiskConfig = (riskLevel) => {
    const configs = {
      0: {
        label: 'Good',
        icon: '😊',
        color: 'from-green-400 to-emerald-600',
        description: 'Air quality is excellent. No health concerns.',
        textColor: 'text-green-100',
      },
      1: {
        label: 'Moderate',
        icon: '😐',
        color: 'from-yellow-400 to-orange-500',
        description: 'Air quality is acceptable for most people.',
        textColor: 'text-yellow-100',
      },
      2: {
        label: 'High Risk',
        icon: '😷',
        color: 'from-orange-500 to-red-600',
        description: 'Unhealthy for sensitive groups. Limit outdoor activities.',
        textColor: 'text-orange-100',
      },
      3: {
        label: 'Very High Risk',
        icon: '☠️',
        color: 'from-red-600 to-purple-900',
        description: 'Unhealthy air quality. Everyone may experience health effects.',
        textColor: 'text-red-100',
      },
    };
    return configs[riskLevel] || configs[0];
  };

  const config = getRiskConfig(result.risk_level);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-br ${config.color} rounded-3xl p-8 border border-white/20 shadow-2xl`}
    >
      {/* Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="text-center mb-6"
      >
        <div className="text-8xl mb-4">{config.icon}</div>
        <h2 className="text-4xl font-extrabold text-white mb-2">
          Risk Level: {result.risk_level}
        </h2>
        <p className="text-2xl font-semibold text-white/90">{config.label}</p>
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/20 backdrop-blur-md rounded-2xl p-6 mb-6"
      >
        <p className={`text-lg ${config.textColor} text-center font-medium`}>
          {config.description}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <p className="text-white/80 text-sm font-medium">State</p>
          </div>
          <p className="text-white text-lg font-bold">{result.state || 'N/A'}</p>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <p className="text-white/80 text-sm font-medium">Area</p>
          </div>
          <p className="text-white text-lg font-bold">{result.area || 'N/A'}</p>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            <p className="text-white/80 text-sm font-medium">Pollutant</p>
          </div>
          <p className="text-white text-lg font-bold">{result.pollutant || 'N/A'}</p>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <p className="text-white/80 text-sm font-medium">AQI Value</p>
          </div>
          <p className="text-white text-lg font-bold">{result.aqi || 'N/A'}</p>
        </div>
      </motion.div>

      {/* Confidence Score */}
      {result.confidence && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 bg-white/20 backdrop-blur-md rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/90 font-medium">Prediction Confidence</span>
            <span className="text-white font-bold">{(result.confidence * 100).toFixed(1)}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence * 100}%` }}
              transition={{ delay: 1, duration: 0.8 }}
              className="bg-white h-3 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResultCard;

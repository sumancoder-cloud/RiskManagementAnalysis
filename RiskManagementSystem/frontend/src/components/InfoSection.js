import React from 'react';
import { motion } from 'framer-motion';

const InfoSection = () => {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered',
      description: 'Random Forest ML model with 100% accuracy on test data',
    },
    {
      icon: '⚡',
      title: 'Real-Time',
      description: 'Instant predictions in milliseconds',
    },
    {
      icon: '📊',
      title: 'Data-Driven',
      description: 'Trained on 235K+ air quality records',
    },
    {
      icon: '🎯',
      title: 'Accurate',
      description: 'Multi-factor analysis for precise risk assessment',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Why Choose Our System?
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Risk Level Guide */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-xl"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Risk Level Guide
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl p-4 border border-white/20">
            <div className="text-3xl mb-2">😊</div>
            <h4 className="text-white font-bold mb-1">Level 0: Good</h4>
            <p className="text-white/90 text-sm">AQI 0-100</p>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 border border-white/20">
            <div className="text-3xl mb-2">😐</div>
            <h4 className="text-white font-bold mb-1">Level 1: Moderate</h4>
            <p className="text-white/90 text-sm">AQI 101-200</p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-4 border border-white/20">
            <div className="text-3xl mb-2">😷</div>
            <h4 className="text-white font-bold mb-1">Level 2: High Risk</h4>
            <p className="text-white/90 text-sm">AQI 201-300</p>
          </div>
          
          <div className="bg-gradient-to-br from-red-600 to-purple-900 rounded-xl p-4 border border-white/20">
            <div className="text-3xl mb-2">☠️</div>
            <h4 className="text-white font-bold mb-1">Level 3: Very High</h4>
            <p className="text-white/90 text-sm">AQI 301+</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InfoSection;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import App from './App';
import WaterQualityApp from './WaterQualityApp';

function MainApp() {
  const [activeTab, setActiveTab] = useState('air'); // 'air' or 'water'

  return (
    <div className="min-h-screen">
      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 right-8 z-50"
      >
        <div className="bg-white/10 backdrop-blur-xl rounded-full p-2 shadow-2xl border border-white/20 flex gap-2">
          <button
            onClick={() => setActiveTab('air')}
            className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
              activeTab === 'air'
                ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>🌍</span>
              Air Quality
            </span>
          </button>
          <button
            onClick={() => setActiveTab('water')}
            className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
              activeTab === 'water'
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>💧</span>
              Water Quality
            </span>
          </button>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'air' ? <App /> : <WaterQualityApp />}
      </motion.div>
    </div>
  );
}

export default MainApp;

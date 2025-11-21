import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import WaterQualityForm from './components/WaterQualityForm';
import WaterQualityResult from './components/WaterQualityResult';

function WaterQualityApp() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async (formData) => {
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/water-quality', formData);
      
      setResult(response.data);
      toast.success('✅ Water quality analysis successful!', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark',
      });
    } catch (error) {
      console.error('Prediction error:', error);
      toast.error('❌ Analysis failed. Please check if the model is trained and server is running.', {
        position: 'top-right',
        autoClose: 4000,
        theme: 'dark',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full blur-3xl opacity-30 -top-48 -left-48 animate-float" />
      <div className="absolute w-[400px] h-[400px] bg-gradient-to-br from-teal-400 to-green-500 rounded-full blur-3xl opacity-30 -bottom-32 -right-32 animate-float" style={{ animationDelay: '5s' }} />
      <div className="absolute w-[350px] h-[350px] bg-gradient-to-br from-purple-400 to-blue-500 rounded-full blur-3xl opacity-30 top-1/2 -right-24 animate-float" style={{ animationDelay: '10s' }} />

      <ToastContainer />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 relative z-10"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-7xl mb-4"
        >
          💧
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight drop-shadow-2xl">
          Water Quality Risk Management
        </h1>
        <p className="text-xl text-white/90 font-medium">
          AI-Powered Water Quality Analysis & Prediction System
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Water Quality Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <WaterQualityForm onSubmit={handlePredict} loading={loading} />
          </motion.div>

          {/* Result Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <WaterQualityResult result={result} loading={loading} />
          </motion.div>
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span>📚</span>
            About Water Quality Analysis
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-6">
              <div className="text-4xl mb-3">⚗️</div>
              <h3 className="text-xl font-bold text-white mb-2">Chemical Parameters</h3>
              <p className="text-white/80">
                Analyzes pH, TDS, BOD, nitrates, and other chemical indicators to assess water safety.
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-6">
              <div className="text-4xl mb-3">🦠</div>
              <h3 className="text-xl font-bold text-white mb-2">Biological Contamination</h3>
              <p className="text-white/80">
                Detects fecal coliform and total coliform levels to identify biological hazards.
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-6">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">WHO Standards</h3>
              <p className="text-white/80">
                Classifications based on World Health Organization drinking water quality guidelines.
              </p>
            </div>
          </div>

          {/* Risk Levels Explanation */}
          <div className="mt-8 bg-white/5 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>📊</span>
              Risk Level Classification
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">✅</div>
                <div>
                  <div className="text-green-400 font-bold">Good (0-1)</div>
                  <div className="text-white/70 text-sm">Safe for consumption</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-3xl">⚠️</div>
                <div>
                  <div className="text-yellow-400 font-bold">Moderate (2-3)</div>
                  <div className="text-white/70 text-sm">Treatment recommended</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-3xl">❌</div>
                <div>
                  <div className="text-red-400 font-bold">Unsafe (4-5)</div>
                  <div className="text-white/70 text-sm">Not safe for use</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="text-center py-8 text-white/80 relative z-10 mt-12"
      >
        <p className="text-lg">
          Built with ❤️ for Water Quality Management
        </p>
      </motion.footer>
    </div>
  );
}

export default WaterQualityApp;

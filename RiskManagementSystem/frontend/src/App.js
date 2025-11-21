import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import PredictionForm from './components/PredictionForm';
import ResultCard from './components/ResultCard';
import InfoSection from './components/InfoSection';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async (formData) => {
    setLoading(true);
    
    try {
      // TODO: Replace with your actual Flask API endpoint
      const response = await axios.post('http://localhost:5000/api/predict', formData);
      
      setResult(response.data);
      toast.success('✅ Prediction successful!', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark',
      });
    } catch (error) {
      console.error('Prediction error:', error);
      toast.error('❌ Prediction failed. Please try again.', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-br from-pink-400 to-red-500 rounded-full blur-3xl opacity-30 -top-48 -left-48 animate-float" />
      <div className="absolute w-[400px] h-[400px] bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full blur-3xl opacity-30 -bottom-32 -right-32 animate-float" style={{ animationDelay: '5s' }} />
      <div className="absolute w-[350px] h-[350px] bg-gradient-to-br from-green-400 to-teal-500 rounded-full blur-3xl opacity-30 top-1/2 -right-24 animate-float" style={{ animationDelay: '10s' }} />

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
          🌍
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight drop-shadow-2xl">
          Environmental Risk Analysis
        </h1>
        <p className="text-xl text-white/90 font-medium">
          AI-Powered Air Quality Prediction System
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Prediction Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <PredictionForm onSubmit={handlePredict} loading={loading} />
          </motion.div>

          {/* Result Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <ResultCard result={result} loading={loading} />
          </motion.div>
        </div>

        {/* Info Section */}
        <InfoSection />
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="text-center py-8 text-white/80 relative z-10 mt-12"
      >
        <p className="text-lg">
          Built with ❤️ 
        </p>
      </motion.footer>
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const WaterQualityForm = () => {
  const [formData, setFormData] = useState({
    temperature: '',
    ph: '',
    conductivity: '',
    dissolved_oxygen: '',
    bod: '',
    nitrate: '',
    tds: '',
    fecal_coliform: '',
    total_coliform: '',
    hardness: '',
    chloramines: '',
    sulfate: '',
    organic_carbon: '',
    trihalomethanes: '',
    turbidity: '',
    state: '',
    year: '2023'
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const states = [
    'ANDHRA PRADESH', 'ASSAM', 'BIHAR', 'GOA', 'GUJARAT', 
    'HARYANA', 'HIMACHAL PRADESH', 'KARNATAKA', 'KERALA',
    'MAHARASHTRA', 'MANIPUR', 'DAMAN AND DIU'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/water-quality', formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to get prediction. Please check the API server.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    const colors = {
      0: 'bg-green-100 border-green-500 text-green-800',
      1: 'bg-blue-100 border-blue-500 text-blue-800',
      2: 'bg-yellow-100 border-yellow-500 text-yellow-800',
      3: 'bg-orange-100 border-orange-500 text-orange-800',
      4: 'bg-red-100 border-red-500 text-red-800',
      5: 'bg-purple-100 border-purple-500 text-purple-800'
    };
    return colors[riskLevel] || 'bg-gray-100 border-gray-500 text-gray-800';
  };

  const isFormValid = formData.ph && formData.state && (
    formData.tds || formData.bod || formData.total_coliform || formData.hardness || formData.turbidity
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-blue-800">
          💧 Water Quality Risk Assessment
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Enter water quality parameters to assess safety risk
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select State</option>
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="2023"
              />
            </div>
          </div>

          {/* Primary Parameters */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              📊 Primary Parameters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  pH * (6.5-8.5)
                </label>
                <input
                  type="number"
                  name="ph"
                  step="0.1"
                  value={formData.ph}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="7.0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Temperature (°C)
                </label>
                <input
                  type="number"
                  name="temperature"
                  step="0.1"
                  value={formData.temperature}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="25.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  TDS (mg/L)
                </label>
                <input
                  type="number"
                  name="tds"
                  step="0.1"
                  value={formData.tds}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="500"
                />
              </div>
            </div>
          </div>

          {/* Chemical Parameters */}
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-900 mb-4">
              🧪 Chemical Parameters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conductivity (μS/cm)
                </label>
                <input
                  type="number"
                  name="conductivity"
                  step="0.1"
                  value={formData.conductivity}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dissolved O₂ (mg/L)
                </label>
                <input
                  type="number"
                  name="dissolved_oxygen"
                  step="0.1"
                  value={formData.dissolved_oxygen}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="7.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  BOD (mg/L)
                </label>
                <input
                  type="number"
                  name="bod"
                  step="0.1"
                  value={formData.bod}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="2.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nitrate (mg/L)
                </label>
                <input
                  type="number"
                  name="nitrate"
                  step="0.1"
                  value={formData.nitrate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="0.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hardness (mg/L)
                </label>
                <input
                  type="number"
                  name="hardness"
                  step="0.1"
                  value={formData.hardness}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chloramines (mg/L)
                </label>
                <input
                  type="number"
                  name="chloramines"
                  step="0.1"
                  value={formData.chloramines}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="5.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sulfate (mg/L)
                </label>
                <input
                  type="number"
                  name="sulfate"
                  step="0.1"
                  value={formData.sulfate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="250"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Organic Carbon (mg/L)
                </label>
                <input
                  type="number"
                  name="organic_carbon"
                  step="0.1"
                  value={formData.organic_carbon}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="10.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trihalomethanes (μg/L)
                </label>
                <input
                  type="number"
                  name="trihalomethanes"
                  step="0.1"
                  value={formData.trihalomethanes}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Turbidity (NTU)
                </label>
                <input
                  type="number"
                  name="turbidity"
                  step="0.1"
                  value={formData.turbidity}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="2.0"
                />
              </div>
            </div>
          </div>

          {/* Biological Parameters */}
          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-red-900 mb-4">
              🦠 Biological Parameters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecal Coliform (MPN/100ml)
                </label>
                <input
                  type="number"
                  name="fecal_coliform"
                  step="0.1"
                  value={formData.fecal_coliform}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Coliform (MPN/100ml)
                </label>
                <input
                  type="number"
                  name="total_coliform"
                  step="0.1"
                  value={formData.total_coliform}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors ${
              isFormValid && !loading
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {loading ? 'Analyzing Water Quality...' : 'Assess Water Quality Risk'}
          </motion.button>
        </form>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <div className={`border-l-4 p-6 rounded-r-lg ${getRiskColor(result.risk_level)}`}>
              <h3 className="text-2xl font-bold mb-4">Assessment Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Water Quality Status:</span>
                  <span className="text-xl font-bold">{result.risk_category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Risk Level:</span>
                  <span>{result.risk_level} / 5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Confidence:</span>
                  <span>{(result.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Location:</span>
                  <span>{result.state}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded"
          >
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default WaterQualityForm;

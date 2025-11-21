import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PredictionForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    state: '',
    area: '',
    stations: '',
    aqi: '',
    pm25: '',
    pm10: '',
    no2: '',
    so2: '',
    co: '',
    o3: '',
  });

  const states = ['Andhra Pradesh', 'Bihar', 'Chhattisgarh', 'Delhi', 'Gujarat', 'Haryana', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid = formData.state && formData.area && formData.stations && formData.aqi &&
                      (formData.pm25 || formData.pm10 || formData.no2 || formData.so2 || formData.co || formData.o3);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h2 className="text-2xl font-bold text-white">Prediction Form</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* State */}
        <div>
          <label className="block text-white/95 font-semibold mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            State
          </label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
          >
            <option value="" className="bg-purple-600">Select State</option>
            {states.map((state) => (
              <option key={state} value={state} className="bg-purple-600">{state}</option>
            ))}
          </select>
        </div>

        {/* Area */}
        <div>
          <label className="block text-white/95 font-semibold mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Area / City
          </label>
          <input
            type="text"
            name="area"
            value={formData.area}
            onChange={handleChange}
            placeholder="e.g., Mumbai, Delhi, Bangalore"
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
          />
        </div>

        {/* Grid for Stations and AQI */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Monitoring Stations */}
          <div>
            <label className="block text-white/95 font-semibold mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Stations
            </label>
            <input
              type="number"
              name="stations"
              value={formData.stations}
              onChange={handleChange}
              placeholder="e.g., 5"
              min="1"
              required
              className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
            />
          </div>

          {/* AQI Value */}
          <div>
            <label className="block text-white/95 font-semibold mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              AQI Value
            </label>
            <input
              type="number"
              name="aqi"
              value={formData.aqi}
              onChange={handleChange}
              placeholder="e.g., 150"
              min="0"
              max="999"
              required
              className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
            />
          </div>
        </div>

        {/* Pollutant Concentrations Section */}
        <div className="border-t-2 border-white/20 pt-5 mt-3">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            <h3 className="text-xl font-bold text-white">Pollutant Concentrations</h3>
          </div>
          <p className="text-white/70 text-sm mb-4">Enter at least one pollutant value (values available on air quality websites)</p>
          
          <div className="grid md:grid-cols-2 gap-5">
            {/* PM2.5 */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                PM2.5 (µg/m³)
              </label>
              <input
                type="number"
                name="pm25"
                value={formData.pm25}
                onChange={handleChange}
                placeholder="e.g., 150"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>

            {/* PM10 */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                PM10 (µg/m³)
              </label>
              <input
                type="number"
                name="pm10"
                value={formData.pm10}
                onChange={handleChange}
                placeholder="e.g., 200"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>

            {/* NO2 */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                NO2 (µg/m³)
              </label>
              <input
                type="number"
                name="no2"
                value={formData.no2}
                onChange={handleChange}
                placeholder="e.g., 80"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>

            {/* SO2 */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                SO2 (µg/m³)
              </label>
              <input
                type="number"
                name="so2"
                value={formData.so2}
                onChange={handleChange}
                placeholder="e.g., 40"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>

            {/* CO */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                CO (mg/m³)
              </label>
              <input
                type="number"
                name="co"
                value={formData.co}
                onChange={handleChange}
                placeholder="e.g., 2.5"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>

            {/* O3 */}
            <div>
              <label className="block text-white/90 font-semibold mb-2">
                O3 (µg/m³)
              </label>
              <input
                type="number"
                name="o3"
                value={formData.o3}
                onChange={handleChange}
                placeholder="e.g., 120"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-xl border-2 border-white/20 bg-white/15 backdrop-blur-md text-white font-medium placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading || !isFormValid}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Predict Risk Level
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default PredictionForm;

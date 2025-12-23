import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import Chart from '../components/Chart';
import { Thermometer, Droplets, Zap, Sun, Wind, AlertTriangle } from 'lucide-react';

const Environment = () => {
  const { environmentData } = useAppContext();
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');

  const getEnvironmentStatus = (data) => {
    const alerts = [];
    
    if (data.temperature > 28 || data.temperature < 18) {
      alerts.push({ type: 'temperature', message: '温度异常', severity: 'high' });
    }
    if (data.humidity > 70 || data.humidity < 40) {
      alerts.push({ type: 'humidity', message: '湿度异常', severity: 'medium' });
    }
    if (data.noiseLevel > 50) {
      alerts.push({ type: 'noise', message: '噪音超标', severity: 'medium' });
    }
    if (data.airQuality < 80) {
      alerts.push({ type: 'air', message: '空气质量差', severity: 'high' });
    }
    
    return alerts;
  };

  const getLineChartData = (dataType) => {
    const hours = timeRange === '24h' ? 24 : timeRange === '12h' ? 12 : 6;
    const labels = [];
    const data = [];
    
    for (let i = hours - 1; i >= 0; i--) {
      const time = new Date();
      time.setHours(time.getHours() - i);
      labels.push(time.getHours() + ':00');
      
      let value;
      switch (dataType) {
        case 'temperature':
          value = 22 + Math.sin(i * 0.5) * 3 + Math.random() * 2;
          break;
        case 'humidity':
          value = 55 + Math.cos(i * 0.3) * 10 + Math.random() * 5;
          break;
        case 'noise':
          value = 35 + Math.sin(i * 0.8) * 8 + Math.random() * 3;
          break;
        case 'lighting':
          value = 400 + Math.cos(i * 0.4) * 50 + Math.random() * 20;
          break;
        default:
          value = 0;
      }
      data.push(Math.round(value * 10) / 10);
    }
    
    return { labels, data };
  };

  const getRoomDistributionData = () => {
    const rooms = ['考场A101', '考场A102', '考场A103', '考场A104', '考场B201', '考场B202'];
    const roomData = rooms.map(room => ({
      name: room,
      temperature: 20 + Math.random() * 10,
      humidity: 45 + Math.random() * 20,
      noise: 30 + Math.random() * 15,
      lighting: 350 + Math.random() * 100,
      airQuality: 70 + Math.random() * 30
    }));
    
    return roomData;
  };

  const roomData = getRoomDistributionData();
  const alerts = getEnvironmentStatus(environmentData);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-900 text-white p-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 
            className="text-3xl font-bold mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            环境监控详情
          </motion.h1>
          <motion.p 
            className="text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            实时监测考场环境数据，确保考试环境安全舒适
          </motion.p>
        </div>

        {/* Environment Status Overview */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Thermometer className="w-6 h-6 text-red-400" />
              <span className="text-sm text-gray-400">温度</span>
            </div>
            <div className="text-2xl font-bold">{environmentData.temperature}°C</div>
            <div className={`text-xs ${environmentData.temperature > 28 || environmentData.temperature < 18 ? 'text-red-400' : 'text-green-400'}`}>
              {environmentData.temperature > 28 || environmentData.temperature < 18 ? '异常' : '正常'}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Droplets className="w-6 h-6 text-blue-400" />
              <span className="text-sm text-gray-400">湿度</span>
            </div>
            <div className="text-2xl font-bold">{environmentData.humidity}%</div>
            <div className={`text-xs ${environmentData.humidity > 70 || environmentData.humidity < 40 ? 'text-red-400' : 'text-green-400'}`}>
              {environmentData.humidity > 70 || environmentData.humidity < 40 ? '异常' : '正常'}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Wind className="w-6 h-6 text-green-400" />
              <span className="text-sm text-gray-400">噪音</span>
            </div>
            <div className="text-2xl font-bold">{environmentData.noiseLevel}dB</div>
            <div className={`text-xs ${environmentData.noiseLevel > 50 ? 'text-red-400' : 'text-green-400'}`}>
              {environmentData.noiseLevel > 50 ? '超标' : '正常'}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Sun className="w-6 h-6 text-yellow-400" />
              <span className="text-sm text-gray-400">光照</span>
            </div>
            <div className="text-2xl font-bold">{environmentData.lighting}lux</div>
            <div className={`text-xs ${environmentData.lighting < 300 || environmentData.lighting > 500 ? 'text-red-400' : 'text-green-400'}`}>
              {environmentData.lighting < 300 || environmentData.lighting > 500 ? '异常' : '正常'}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-6 h-6 text-purple-400" />
              <span className="text-sm text-gray-400">空气质量</span>
            </div>
            <div className="text-2xl font-bold">{environmentData.airQuality}</div>
            <div className={`text-xs ${environmentData.airQuality < 80 ? 'text-red-400' : 'text-green-400'}`}>
              {environmentData.airQuality < 80 ? '较差' : '良好'}
            </div>
          </div>
        </motion.div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <motion.div 
            className="bg-red-900 border border-red-700 rounded-lg p-4 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center mb-3">
              <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
              <h3 className="text-lg font-semibold text-red-200">环境异常警报</h3>
            </div>
            <div className="space-y-2">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-center text-red-300">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  {alert.message}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Controls */}
        <motion.div 
          className="flex flex-wrap gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400">时间范围:</label>
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded px-3 py-1 text-sm"
            >
              <option value="6h">近6小时</option>
              <option value="12h">近12小时</option>
              <option value="24h">近24小时</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400">考场:</label>
            <select 
              value={selectedRoom} 
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded px-3 py-1 text-sm"
            >
              <option value="all">全部考场</option>
              <option value="A101">考场A101</option>
              <option value="A102">考场A102</option>
              <option value="A103">考场A103</option>
              <option value="A104">考场A104</option>
              <option value="B201">考场B201</option>
              <option value="B202">考场B202</option>
            </select>
          </div>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Temperature Trend */}
          <motion.div 
            className="bg-gray-800 rounded-lg p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-lg font-semibold mb-4">温度变化趋势</h3>
            <Chart
              type="line"
              data={{
                labels: getLineChartData('temperature').labels,
                datasets: [{
                  label: '温度 (°C)',
                  data: getLineChartData('temperature').data,
                  borderColor: '#ef4444',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  tension: 0.4
                }]
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false }
                },
                scales: {
                  y: {
                    beginAtZero: false,
                    min: 15,
                    max: 35,
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  },
                  x: {
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  }
                }
              }}
            />
          </motion.div>

          {/* Humidity Trend */}
          <motion.div 
            className="bg-gray-800 rounded-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold mb-4">湿度变化趋势</h3>
            <Chart
              type="line"
              data={{
                labels: getLineChartData('humidity').labels,
                datasets: [{
                  label: '湿度 (%)',
                  data: getLineChartData('humidity').data,
                  borderColor: '#3b82f6',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  tension: 0.4
                }]
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false }
                },
                scales: {
                  y: {
                    beginAtZero: false,
                    min: 20,
                    max: 80,
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  },
                  x: {
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  }
                }
              }}
            />
          </motion.div>

          {/* Noise Level Trend */}
          <motion.div 
            className="bg-gray-800 rounded-lg p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-lg font-semibold mb-4">噪音水平趋势</h3>
            <Chart
              type="line"
              data={{
                labels: getLineChartData('noise').labels,
                datasets: [{
                  label: '噪音 (dB)',
                  data: getLineChartData('noise').data,
                  borderColor: '#10b981',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  tension: 0.4
                }]
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false }
                },
                scales: {
                  y: {
                    beginAtZero: false,
                    min: 20,
                    max: 60,
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  },
                  x: {
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  }
                }
              }}
            />
          </motion.div>

          {/* Lighting Trend */}
          <motion.div 
            className="bg-gray-800 rounded-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="text-lg font-semibold mb-4">光照强度趋势</h3>
            <Chart
              type="line"
              data={{
                labels: getLineChartData('lighting').labels,
                datasets: [{
                  label: '光照 (lux)',
                  data: getLineChartData('lighting').data,
                  borderColor: '#f59e0b',
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  tension: 0.4
                }]
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false }
                },
                scales: {
                  y: {
                    beginAtZero: false,
                    min: 300,
                    max: 500,
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  },
                  x: {
                    grid: { color: '#374151' },
                    ticks: { color: '#9ca3af' }
                  }
                }
              }}
            />
          </motion.div>
        </div>

        {/* Room Distribution Table */}
        <motion.div 
          className="bg-gray-800 rounded-lg p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h3 className="text-lg font-semibold mb-4">各考场环境数据</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300">考场</th>
                  <th className="text-left py-3 px-4 text-gray-300">温度(°C)</th>
                  <th className="text-left py-3 px-4 text-gray-300">湿度(%)</th>
                  <th className="text-left py-3 px-4 text-gray-300">噪音(dB)</th>
                  <th className="text-left py-3 px-4 text-gray-300">光照(lux)</th>
                  <th className="text-left py-3 px-4 text-gray-300">空气质量</th>
                  <th className="text-left py-3 px-4 text-gray-300">状态</th>
                </tr>
              </thead>
              <tbody>
                {roomData.map((room, index) => {
                  const roomAlerts = getEnvironmentStatus(room);
                  return (
                    <tr key={index} className="border-b border-gray-700 hover:bg-gray-700">
                      <td className="py-3 px-4">{room.name}</td>
                      <td className="py-3 px-4">
                        <span className={room.temperature > 28 || room.temperature < 18 ? 'text-red-400' : 'text-green-400'}>
                          {room.temperature.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={room.humidity > 70 || room.humidity < 40 ? 'text-red-400' : 'text-green-400'}>
                          {room.humidity.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={room.noise > 50 ? 'text-red-400' : 'text-green-400'}>
                          {room.noise.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={room.lighting < 300 || room.lighting > 500 ? 'text-red-400' : 'text-green-400'}>
                          {room.lighting.toFixed(0)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={room.airQuality < 80 ? 'text-red-400' : 'text-green-400'}>
                          {room.airQuality.toFixed(0)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {roomAlerts.length > 0 ? (
                          <span className="text-red-400">异常</span>
                        ) : (
                          <span className="text-green-400">正常</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Environment;
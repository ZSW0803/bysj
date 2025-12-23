import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, AlertTriangle, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import Chart from '../components/Chart';

/**
 * 异常情况详情页面
 */
const AbnormalStats = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { abnormalStats } = state;

  const handleBack = () => {
    navigate('/');
  };

  if (!abnormalStats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">暂无异常统计数据</h2>
          <button
            onClick={handleBack}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  // 准备柱状图数据
  const prepareBarData = () => {
    if (!abnormalStats.byType || abnormalStats.byType.length === 0) {
      return {
        categories: ['暂无数据'],
        data: [0]
      };
    }

    return {
      categories: abnormalStats.byType.map(item => item.type),
      data: abnormalStats.byType.map(item => item.count)
    };
  };

  // 准备饼图数据
  const preparePieData = () => {
    if (!abnormalStats.byType || abnormalStats.byType.length === 0) {
      return {
        name: '异常类型分布',
        data: []
      };
    }

    const colors = ['#ef4444', '#f59e0b', '#8b5cf6', '#06b6d4', '#10b981', '#f97316'];
    
    return {
      name: '异常类型分布',
      data: abnormalStats.byType.map((item, index) => ({
        value: item.count,
        name: item.type,
        itemStyle: { color: colors[index % colors.length] }
      }))
    };
  };

  const barData = prepareBarData();
  const pieData = preparePieData();

  // 获取状态图标
  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <AlertCircle className="text-yellow-400" size={16} />;
      case 'processing':
        return <Clock className="text-blue-400" size={16} />;
      case 'resolved':
        return <CheckCircle className="text-green-400" size={16} />;
      default:
        return <AlertTriangle className="text-red-400" size={16} />;
    }
  };

  // 获取状态文本
  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return '待处理';
      case 'processing':
        return '处理中';
      case 'resolved':
        return '已解决';
      default:
        return '未知';
    }
  };

  // 获取状态颜色
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400';
      case 'processing':
        return 'text-blue-400';
      case 'resolved':
        return 'text-green-400';
      default:
        return 'text-red-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      {/* 页面头部 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1, rotate: -10 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleBack}
            className="bg-black bg-opacity-60 backdrop-blur-sm border border-gray-700 rounded-full p-3 text-cyan-400 hover:text-cyan-300 hover:border-cyan-400 transition-all"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div>
            <h1 className="text-3xl font-bold text-white">异常情况详情</h1>
            <p className="text-cyan-400">详细的异常类型统计和处理状态</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">异常总数</div>
          <div className="text-2xl font-bold text-red-400">{abnormalStats.total}</div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* 左侧统计概览 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          {/* 总体统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <AlertTriangle className="mr-2 text-red-400" size={20} />
              异常统计
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">异常总数</span>
                <span className="text-red-400 font-bold text-lg">{abnormalStats.total}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">异常类型</span>
                <span className="text-cyan-400 font-bold text-lg">{abnormalStats.byType.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">最近异常</span>
                <span className="text-yellow-400 font-bold text-lg">{abnormalStats.recent.length}</span>
              </div>
            </div>
          </div>

          {/* 类型统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">类型分布</h2>
            <div className="space-y-3">
              {abnormalStats.byType.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">{item.type}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-medium">{item.count}</span>
                    <span className="text-gray-400 text-xs">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 中间图表区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6"
        >
          {/* 柱状图 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">异常类型统计</h2>
            <div className="h-64">
              <Chart 
                data={barData} 
                type="bar" 
                options={{
                  grid: {
                    top: 20,
                    right: 10,
                    bottom: 60,
                    left: 40
                  },
                  xAxis: {
                    axisLabel: {
                      rotate: 45,
                      fontSize: 10
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* 饼图 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">异常类型分布</h2>
            <div className="h-48">
              <Chart 
                data={pieData} 
                type="pie" 
                options={{
                  legend: {
                    bottom: 0,
                    textStyle: {
                      color: '#ffffff',
                      fontSize: 10
                    }
                  }
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* 右侧详细列表 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          {/* 最近异常记录 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">最近异常记录</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {abnormalStats.recent.map((record, index) => (
                <div key={record.id} className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-medium text-sm">{record.type}</h3>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(record.status)}
                      <span className={`text-xs ${getStatusColor(record.status)}`}>
                        {getStatusText(record.status)}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-xs mb-2">{record.description}</p>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>{record.roomName}</span>
                    <span>{new Date(record.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 状态统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">处理状态统计</h2>
            <div className="space-y-3">
              {['pending', 'processing', 'resolved'].map(status => {
                const count = abnormalStats.recent.filter(record => record.status === status).length;
                const percentage = abnormalStats.recent.length > 0 
                  ? Math.round((count / abnormalStats.recent.length) * 100) 
                  : 0;
                
                return (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(status)}
                      <span className={`text-sm ${getStatusColor(status)}`}>
                        {getStatusText(status)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">{count}</span>
                      <span className="text-gray-400 text-xs">({percentage}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AbnormalStats;
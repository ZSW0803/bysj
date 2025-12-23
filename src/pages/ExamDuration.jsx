import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import Chart from '../components/Chart';

/**
 * 考试时长详情页面
 */
const ExamDuration = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { examDuration } = state;

  const handleBack = () => {
    navigate('/');
  };

  if (!examDuration || !examDuration.rooms) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">暂无考试时长数据</h2>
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

  // 准备进度数据
  const prepareProgressData = () => {
    return {
      categories: examDuration.rooms.map(room => room.roomName),
      data: examDuration.rooms.map(room => room.progress)
    };
  };

  // 准备剩余时间数据
  const prepareRemainingTimeData = () => {
    return {
      categories: examDuration.rooms.map(room => room.roomName),
      data: examDuration.rooms.map(room => room.remainingTime)
    };
  };

  const progressData = prepareProgressData();
  const remainingTimeData = prepareRemainingTimeData();

  // 获取警告状态的考场
  const warningRooms = examDuration.rooms.filter(room => room.isWarning);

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
            <h1 className="text-3xl font-bold text-white">考试时长详情</h1>
            <p className="text-cyan-400">各考场考试进度和剩余时间监控</p>
          </div>
        </div>
        {warningRooms.length > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-3 flex items-center space-x-2"
          >
            <AlertTriangle className="text-red-400" size={20} />
            <span className="text-red-400 font-medium">
              {warningRooms.length} 个考场即将超时
            </span>
          </motion.div>
        )}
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
              <Clock className="mr-2 text-cyan-400" size={20} />
              时长统计
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">考场总数</span>
                <span className="text-cyan-400 font-bold text-lg">{examDuration.rooms.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">平均进度</span>
                <span className="text-green-400 font-bold text-lg">
                  {Math.round(
                    examDuration.rooms.reduce((sum, room) => sum + room.progress, 0) / examDuration.rooms.length
                  )}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">警告考场</span>
                <span className={`font-bold text-lg ${
                  warningRooms.length > 0 ? 'text-red-400' : 'text-green-400'
                }`}>
                  {warningRooms.length}
                </span>
              </div>
            </div>
          </div>

          {/* 时间统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">时间统计</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">最短已用时间</span>
                <span className="text-white">
                  {Math.min(...examDuration.rooms.map(room => room.elapsedTime))} 分钟
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">最长已用时间</span>
                <span className="text-white">
                  {Math.max(...examDuration.rooms.map(room => room.elapsedTime))} 分钟
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">最少剩余时间</span>
                <span className="text-white">
                  {Math.min(...examDuration.rooms.map(room => room.remainingTime))} 分钟
                </span>
              </div>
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
          {/* 进度图表 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">各考场进度</h2>
            <div className="h-64">
              <Chart 
                data={progressData} 
                type="bar" 
                options={{
                  grid: {
                    top: 20,
                    right: 10,
                    bottom: 40,
                    left: 40
                  },
                  xAxis: {
                    axisLabel: {
                      rotate: 45
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* 剩余时间图表 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">剩余时间</h2>
            <div className="h-48">
              <Chart 
                data={remainingTimeData} 
                type="bar" 
                options={{
                  grid: {
                    top: 20,
                    right: 10,
                    bottom: 40,
                    left: 40
                  },
                  series: [{
                    data: remainingTimeData.data,
                    type: 'bar',
                    itemStyle: {
                      borderRadius: [4, 4, 0, 0],
                      color: function(params) {
                        // 根据剩余时间设置颜色
                        if (params.value < 15) return '#ef4444'; // 红色 - 警告
                        if (params.value < 30) return '#f59e0b'; // 橙色 - 注意
                        return '#10b981'; // 绿色 - 正常
                      }
                    }
                  }]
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
          {/* 各考场时长详情 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">考场时长详情</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {examDuration.rooms.map((room, index) => (
                <div key={room.roomId} className={`bg-gray-800 bg-opacity-50 rounded-lg p-3 ${
                  room.isWarning ? 'border border-red-500' : ''
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-medium">{room.roomName}</h3>
                    {room.isWarning && (
                      <AlertTriangle className="text-red-400" size={16} />
                    )}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">已用时间</span>
                      <span className="text-white">{room.elapsedTime} 分钟</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">剩余时间</span>
                      <span className={room.isWarning ? 'text-red-400 font-bold' : 'text-white'}>
                        {room.remainingTime} 分钟
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">进度</span>
                      <span className="text-cyan-400">{room.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                      <div 
                        className={`h-2 rounded-full ${
                          room.progress >= 80 ? 'bg-green-500' :
                          room.progress >= 50 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${room.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 警告考场列表 */}
          {warningRooms.length > 0 && (
            <div className="bg-red-900 bg-opacity-20 backdrop-blur-sm rounded-xl p-6 border border-red-500">
              <h2 className="text-xl font-semibold text-red-400 mb-4 flex items-center">
                <AlertTriangle className="mr-2" size={20} />
                超时预警考场
              </h2>
              <div className="space-y-2">
                {warningRooms.map(room => (
                  <div key={room.roomId} className="flex items-center justify-between bg-red-800 bg-opacity-30 rounded p-2">
                    <span className="text-white">{room.roomName}</span>
                    <span className="text-red-300 text-sm">
                      剩余 {room.remainingTime} 分钟
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ExamDuration;
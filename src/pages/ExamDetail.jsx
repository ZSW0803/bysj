import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, BookOpen, Clock, MapPin, User, Calendar } from 'lucide-react';
import Chart from '../components/Chart';

/**
 * 考试详情页面
 */
const ExamDetail = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { examInfo } = state;

  const handleBack = () => {
    navigate('/');
  };

  if (!examInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">暂无考试数据</h2>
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

  // 准备图表数据
  const prepareChartData = () => {
    return {
      categories: ['考场数量', '考生总数', '考试时长'],
      data: [examInfo.roomCount, examInfo.totalStudents, examInfo.duration]
    };
  };

  const chartData = prepareChartData();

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
            <h1 className="text-3xl font-bold text-white">考试详情</h1>
            <p className="text-cyan-400">详细的考试基础信息</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">考试状态</div>
          <div className={`text-lg font-semibold ${
            examInfo.status === 'in-progress' ? 'text-green-400' :
            examInfo.status === 'waiting' ? 'text-yellow-400' :
            'text-gray-400'
          }`}>
            {examInfo.status === 'in-progress' ? '进行中' :
             examInfo.status === 'waiting' ? '等待中' : '已结束'}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* 左侧详细信息 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* 基本信息卡片 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <BookOpen className="mr-2 text-cyan-400" size={20} />
              基本信息
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <BookOpen className="text-cyan-400" size={16} />
                <div>
                  <div className="text-gray-400 text-sm">考试科目</div>
                  <div className="text-white font-medium">{examInfo.subject}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="text-cyan-400" size={16} />
                <div>
                  <div className="text-gray-400 text-sm">开始时间</div>
                  <div className="text-white font-medium">
                    {new Date(examInfo.startTime).toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="text-cyan-400" size={16} />
                <div>
                  <div className="text-gray-400 text-sm">结束时间</div>
                  <div className="text-white font-medium">
                    {new Date(examInfo.endTime).toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="text-cyan-400" size={16} />
                <div>
                  <div className="text-gray-400 text-sm">考试时长</div>
                  <div className="text-white font-medium">{examInfo.duration} 分钟</div>
                </div>
              </div>
            </div>
          </div>

          {/* 统计信息卡片 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <User className="mr-2 text-cyan-400" size={20} />
              统计信息
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">{examInfo.roomCount}</div>
                <div className="text-gray-400 text-sm">考场数量</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{examInfo.totalStudents}</div>
                <div className="text-gray-400 text-sm">考生总数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{examInfo.duration}</div>
                <div className="text-gray-400 text-sm">考试时长(分)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {Math.round(((new Date(examInfo.endTime) - new Date(examInfo.startTime)) / (1000 * 60)) * 10) / 10}
                </div>
                <div className="text-gray-400 text-sm">实际时长(分)</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 右侧图表 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">数据概览</h2>
            <div className="h-64">
              <Chart 
                data={chartData} 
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
                      rotate: 0
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* 状态指示器 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">状态监控</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">考试状态</span>
                <div className={`w-3 h-3 rounded-full ${
                  examInfo.status === 'in-progress' ? 'bg-green-400' :
                  examInfo.status === 'waiting' ? 'bg-yellow-400' :
                  'bg-gray-400'
                }`} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">时间状态</span>
                <span className={`text-sm ${
                  new Date() >= new Date(examInfo.startTime) && new Date() <= new Date(examInfo.endTime)
                    ? 'text-green-400' : 'text-gray-400'
                }`}>
                  {new Date() >= new Date(examInfo.startTime) && new Date() <= new Date(examInfo.endTime)
                    ? '进行中' : '非考试时段'
                  }
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ExamDetail;
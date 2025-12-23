import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, Users, UserCheck, UserX, UserPlus } from 'lucide-react';
import Chart from '../components/Chart';

/**
 * 考生状态详情页面
 */
const StudentStatus = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { studentStatus } = state;

  const handleBack = () => {
    navigate('/');
  };

  if (!studentStatus) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">暂无考生状态数据</h2>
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

  // 准备饼图数据
  const preparePieData = () => {
    return {
      name: '考生状态分布',
      data: [
        { value: studentStatus.checkedIn, name: '已签到', itemStyle: { color: '#10b981' } },
        { value: studentStatus.inExam, name: '考试中', itemStyle: { color: '#06b6d4' } },
        { value: studentStatus.completed, name: '已完成', itemStyle: { color: '#8b5cf6' } },
        { value: studentStatus.abnormal, name: '异常', itemStyle: { color: '#ef4444' } }
      ].filter(item => item.value > 0)
    };
  };

  // 准备柱状图数据（各考场详情）
  const prepareBarData = () => {
    if (!studentStatus.details || studentStatus.details.length === 0) {
      return {
        categories: ['暂无数据'],
        data: [0]
      };
    }

    return {
      categories: studentStatus.details.map(detail => detail.roomName),
      data: studentStatus.details.map(detail => detail.status.total)
    };
  };

  const pieData = preparePieData();
  const barData = prepareBarData();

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
            <h1 className="text-3xl font-bold text-white">考生状态详情</h1>
            <p className="text-cyan-400">详细的考生状态分布和统计</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">考生总数</div>
          <div className="text-2xl font-bold text-cyan-400">{studentStatus.total}</div>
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
              <Users className="mr-2 text-cyan-400" size={20} />
              总体统计
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-green-500 bg-opacity-20 rounded-lg">
                <div className="text-2xl font-bold text-green-400">{studentStatus.checkedIn}</div>
                <div className="text-gray-300 text-sm">已签到</div>
              </div>
              <div className="text-center p-3 bg-cyan-500 bg-opacity-20 rounded-lg">
                <div className="text-2xl font-bold text-cyan-400">{studentStatus.inExam}</div>
                <div className="text-gray-300 text-sm">考试中</div>
              </div>
              <div className="text-center p-3 bg-purple-500 bg-opacity-20 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">{studentStatus.completed}</div>
                <div className="text-gray-300 text-sm">已完成</div>
              </div>
              <div className="text-center p-3 bg-red-500 bg-opacity-20 rounded-lg">
                <div className="text-2xl font-bold text-red-400">{studentStatus.abnormal}</div>
                <div className="text-gray-300 text-sm">异常</div>
              </div>
            </div>
          </div>

          {/* 百分比统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">百分比分布</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-green-400">已签到</span>
                <span className="text-white">{Math.round((studentStatus.checkedIn / studentStatus.total) * 100)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-cyan-400">考试中</span>
                <span className="text-white">{Math.round((studentStatus.inExam / studentStatus.total) * 100)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-400">已完成</span>
                <span className="text-white">{Math.round((studentStatus.completed / studentStatus.total) * 100)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-red-400">异常</span>
                <span className="text-white">{Math.round((studentStatus.abnormal / studentStatus.total) * 100)}%</span>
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
          {/* 饼图 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">状态分布</h2>
            <div className="h-64">
              <Chart 
                data={pieData} 
                type="pie" 
                options={{
                  legend: {
                    bottom: 0,
                    textStyle: {
                      color: '#ffffff'
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* 各考场人数统计 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">各考场人数</h2>
            <div className="h-48">
              <Chart 
                data={barData} 
                type="bar" 
                options={{
                  grid: {
                    top: 20,
                    right: 10,
                    bottom: 40,
                    left: 40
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
          {/* 各考场详情 */}
          <div className="bg-black bg-opacity-60 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">考场详情</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {studentStatus.details && studentStatus.details.map((detail, index) => (
                <div key={detail.roomId} className="bg-gray-800 bg-opacity-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-medium">{detail.roomName}</h3>
                    <span className="text-cyan-400 text-sm">{detail.status.total}人</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-green-400">已签到</span>
                      <span className="text-white">{detail.status.checkedIn}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-cyan-400">考试中</span>
                      <span className="text-white">{detail.status.inExam}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">已完成</span>
                      <span className="text-white">{detail.status.completed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-400">异常</span>
                      <span className="text-white">{detail.status.abnormal}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentStatus;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import MonitorCard from '../components/MonitorCard';
import { 
  BookOpen, 
  Users, 
  Clock, 
  AlertTriangle, 
  Megaphone, 
  Thermometer 
} from 'lucide-react';

/**
 * 主监控大屏页面
 */
const Dashboard = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { 
    examInfo, 
    studentStatus, 
    examDuration, 
    abnormalStats, 
    environmentData, 
    announcements,
    loading 
  } = state;

  // 处理卡片点击事件
  const handleCardClick = (route) => {
    navigate(route);
  };

  // 获取最新公告
  const getLatestAnnouncement = () => {
    if (announcements && announcements.length > 0) {
      return announcements[0];
    }
    return null;
  };

  const latestAnnouncement = getLatestAnnouncement();

  if (loading) {
    return (
      <div className="app-bg flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary-400 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 app-bg">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2 tracking-wide">
          运营数据中心可视化大屏
        </h1>
        <p className="text-primary-400 text-lg">
          考场智控系统实时监控
        </p>
      </motion.div>

      {/* 主要监控卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* 考试基础信息卡片 */}
        <MonitorCard
          title="考试基础信息"
          icon={<BookOpen size={24} />}
          data={examInfo}
          chartType="bar"
          onClick={() => handleCardClick('/exam-detail')}
          animationDelay={0.1}
        />

        {/* 考生状态分布卡片 */}
        <MonitorCard
          title="考生状态分布"
          icon={<Users size={24} />}
          data={studentStatus}
          chartType="pie"
          onClick={() => handleCardClick('/student-status')}
          animationDelay={0.2}
        />

        {/* 考试时长监控卡片 */}
        <MonitorCard
          title="考试时长监控"
          icon={<Clock size={24} />}
          data={examDuration}
          chartType="gauge"
          onClick={() => handleCardClick('/exam-duration')}
          animationDelay={0.3}
        />

        {/* 异常情况统计卡片 */}
        <MonitorCard
          title="异常情况统计"
          icon={<AlertTriangle size={24} />}
          data={abnormalStats}
          chartType="bar"
          onClick={() => handleCardClick('/abnormal-stats')}
          animationDelay={0.4}
        />

        {/* 考场公告卡片 */}
        <MonitorCard
          title="考场公告"
          icon={<Megaphone size={24} />}
          data={latestAnnouncement ? { total: announcements.length } : null}
          chartType="bar"
          onClick={() => handleCardClick('/announcement')}
          animationDelay={0.5}
        />

        {/* 考场环境监测卡片 */}
        <MonitorCard
          title="考场环境监测"
          icon={<Thermometer size={24} />}
          data={environmentData}
          chartType="line"
          onClick={() => handleCardClick('/environment')}
          animationDelay={0.6}
        />
      </div>

      {/* 公告滚动条 */}
      {latestAnnouncement && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 max-w-7xl mx-auto"
        >
          <div className="card-elevated rounded-xl p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <Megaphone size={20} className="text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {latestAnnouncement.title}
                </p>
                <p className="text-sm text-gray-300 truncate">
                  {latestAnnouncement.content}
                </p>
              </div>
              <div className="flex-shrink-0 text-xs text-gray-400">
                {new Date(latestAnnouncement.timestamp).toLocaleString()}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 数据更新时间 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-6 text-center text-gray-400 text-sm"
      >
        数据实时更新 | 最后更新: {new Date().toLocaleString()}
      </motion.div>
    </div>
  );
};

export default Dashboard;

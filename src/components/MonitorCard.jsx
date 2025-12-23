import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Chart from './Chart';

/**
 * 监控卡片组件
 * @param {MonitorCardProps} props - 卡片属性
 */
const MonitorCard = ({ title, icon, data, chartType, onClick, animationDelay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  // 准备图表数据
  const prepareChartData = () => {
    if (!data) return null;

    switch (chartType) {
      case 'pie':
        return {
          name: title,
          data: [
            { value: data.checkedIn || 0, name: '已签到', itemStyle: { color: '#10b981' } },
            { value: data.inExam || 0, name: '考试中', itemStyle: { color: '#06b6d4' } },
            { value: data.completed || 0, name: '已完成', itemStyle: { color: '#8b5cf6' } },
            { value: data.abnormal || 0, name: '异常', itemStyle: { color: '#ef4444' } }
          ].filter(item => item.value > 0)
        };

      case 'bar':
        if (data.byType) {
          return {
            categories: data.byType.map(item => item.type),
            data: data.byType.map(item => item.count)
          };
        }
        return {
          categories: ['数据'],
          data: [data.total || 0]
        };

      case 'gauge':
        if (data.rooms && data.rooms.length > 0) {
          const avgProgress = data.rooms.reduce((sum, room) => sum + room.progress, 0) / data.rooms.length;
          return {
            data: [{
              value: Math.round(avgProgress * 10) / 10,
              name: '平均进度'
            }]
          };
        }
        return {
          data: [{
            value: data.progress || 0,
            name: '进度'
          }]
        };

      case 'line':
        if (data.trends) {
          return {
            categories: data.trends.map(item => {
              const date = new Date(item.timestamp);
              return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
            }),
            series: [
              {
                name: '温度',
                data: data.trends.map(item => item.temperature),
                itemStyle: { color: '#ef4444' }
              },
              {
                name: '湿度',
                data: data.trends.map(item => item.humidity),
                itemStyle: { color: '#06b6d4' }
              }
            ]
          };
        }
        return {
          categories: ['0', '1', '2', '3', '4', '5'],
          series: [{
            name: '数据',
            data: [0, 0, 0, 0, 0, 0],
            itemStyle: { color: '#06b6d4' }
          }]
        };

      default:
        return null;
    }
  };

  const chartData = prepareChartData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: animationDelay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative card-elevated rounded-2xl p-6
        hover:border-primary-500 hover:shadow-glow
        transition-all duration-300 cursor-pointer
        ${isHovered ? 'ring-1 ring-primary-400/30' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* 卡片头部 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-primary-400 text-xl">
            {icon}
          </div>
          <h3 className="text-white text-lg font-semibold tracking-wide">{title}</h3>
        </div>
        <div className="text-gray-400 text-sm">
          {data?.total !== undefined && (
            <span className="text-white font-bold">{data.total}</span>
          )}
        </div>
      </div>

      {/* 数据概览 */}
      {data && chartType !== 'gauge' && chartType !== 'line' && (
        <div className="mb-4">
          {data.total !== undefined && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-300">总计</span>
              <span className="text-white font-bold text-lg">{data.total}</span>
            </div>
          )}
          {data.checkedIn !== undefined && (
            <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
              <div className="flex justify-between">
                <span className="text-accent-green">已签到</span>
                <span className="text-white">{data.checkedIn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-primary-400">考试中</span>
                <span className="text-white">{data.inExam}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-accent-purple">已完成</span>
                <span className="text-white">{data.completed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-accent-red">异常</span>
                <span className="text-white">{data.abnormal}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 图表区域 */}
      {chartData && (
        <div className="h-40">
          <Chart 
            data={chartData} 
            type={chartType} 
            options={{
              grid: {
                top: 10,
                right: 10,
                bottom: 20,
                left: 10
              }
            }}
          />
        </div>
      )}

      {/* 悬停效果 */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-primary-400/5 rounded-2xl pointer-events-none"
        />
      )}
    </motion.div>
  );
};

export default MonitorCard;

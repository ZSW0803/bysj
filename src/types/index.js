/**
 * 考试基础信息模型
 * @typedef {Object} ExamInfo
 * @property {string} id - 考试ID
 * @property {string} subject - 考试科目
 * @property {string} startTime - 开始时间
 * @property {string} endTime - 结束时间
 * @property {number} duration - 考试时长(分钟)
 * @property {number} roomCount - 考场数量
 * @property {number} totalStudents - 考生总数
 * @property {'waiting'|'in-progress'|'completed'} status - 考试状态
 */

/**
 * 考生状态模型
 * @typedef {Object} StudentStatus
 * @property {number} total - 总人数
 * @property {number} checkedIn - 已签到人数
 * @property {number} inExam - 考试中人数
 * @property {number} completed - 已完成人数
 * @property {number} abnormal - 异常人数
 * @property {Array<{roomId: string, roomName: string, status: Record<string, number>}>} details - 各考场详情
 */

/**
 * 考试时长模型
 * @typedef {Object} ExamDuration
 * @property {Array<{roomId: string, roomName: string, startTime: string, elapsedTime: number, remainingTime: number, progress: number, isWarning: boolean}>} rooms - 各考场时长信息
 */

/**
 * 异常情况模型
 * @typedef {Object} AbnormalStats
 * @property {number} total - 异常总数
 * @property {Array<{type: string, count: number, percentage: number}>} byType - 按类型统计
 * @property {Array<{id: string, type: string, description: string, roomName: string, timestamp: string, status: 'pending'|'processing'|'resolved'}>} recent - 最近异常记录
 */

/**
 * 环境数据模型
 * @typedef {Object} EnvironmentData
 * @property {Array<{roomId: string, roomName: string, temperature: number, humidity: number, noise: number, light: number, airQuality: number, timestamp: string}>} rooms - 各考场环境数据
 * @property {Array<{timestamp: string, temperature: number, humidity: number, noise: number}>} trends - 环境趋势数据
 */

/**
 * 应用状态模型
 * @typedef {Object} AppState
 * @property {ExamInfo|null} examInfo - 考试信息
 * @property {StudentStatus|null} studentStatus - 考生状态
 * @property {ExamDuration|null} examDuration - 考试时长
 * @property {AbnormalStats|null} abnormalStats - 异常统计
 * @property {EnvironmentData|null} environmentData - 环境数据
 * @property {boolean} loading - 加载状态
 * @property {string|null} error - 错误信息
 */

/**
 * 监控卡片属性
 * @typedef {Object} MonitorCardProps
 * @property {string} title - 卡片标题
 * @property {React.ReactNode} icon - 图标
 * @property {any} data - 数据
 * @property {'pie'|'bar'|'gauge'|'line'} chartType - 图表类型
 * @property {Function} onClick - 点击事件处理函数
 * @property {number} [animationDelay] - 动画延迟
 */

/**
 * 图表组件属性
 * @typedef {Object} ChartProps
 * @property {any} data - 图表数据
 * @property {string} type - 图表类型
 * @property {any} [options] - ECharts配置选项
 * @property {Function} [onHover] - 悬停事件处理函数
 */

/**
 * 页面过渡组件属性
 * @typedef {Object} PageTransitionProps
 * @property {React.ReactNode} children - 子组件
 * @property {'fade'|'slide'|'scale'} animationType - 动画类型
 * @property {number} [duration] - 动画时长
 */

export default {
  // 这里可以导出一些常量或工具函数
};
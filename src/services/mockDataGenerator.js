/**
 * 模拟数据生成器类
 * 根据技术架构文档生成各类监控数据
 */
export class MockDataGenerator {
  
  /**
   * 生成考试基础信息
   * @returns {ExamInfo} 考试基础信息
   */
  static generateExamInfo() {
    const subjects = ['数学', '语文', '英语', '物理', '化学', '生物', '历史', '地理', '政治'];
    const statuses = ['waiting', 'in-progress', 'completed'];
    
    const now = new Date();
    const startTime = new Date(now.getTime() - Math.random() * 2 * 60 * 60 * 1000); // 随机开始时间（过去2小时内）
    const duration = 120 + Math.floor(Math.random() * 60); // 120-180分钟
    const endTime = new Date(startTime.getTime() + duration * 60 * 1000);
    
    return {
      id: `exam_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      subject: subjects[Math.floor(Math.random() * subjects.length)],
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      duration: duration,
      roomCount: Math.floor(Math.random() * 10) + 5, // 5-14个考场
      totalStudents: Math.floor(Math.random() * 200) + 100, // 100-300名考生
      status: statuses[Math.floor(Math.random() * statuses.length)]
    };
  }

  /**
   * 生成考生状态数据
   * @returns {StudentStatus} 考生状态数据
   */
  static generateStudentStatus() {
    const total = Math.floor(Math.random() * 200) + 100;
    const checkedIn = Math.floor(Math.random() * total * 0.9); // 最多90%已签到
    const inExam = Math.floor(Math.random() * (total - checkedIn));
    const completed = Math.floor(Math.random() * (total - checkedIn - inExam));
    const abnormal = Math.floor(Math.random() * (total * 0.1)); // 最多10%异常
    
    // 生成各考场详情
    const roomCount = Math.floor(Math.random() * 10) + 5;
    const details = [];
    
    for (let i = 0; i < roomCount; i++) {
      const roomTotal = Math.floor(total / roomCount) + Math.floor(Math.random() * 10) - 5;
      const roomCheckedIn = Math.floor(Math.random() * roomTotal * 0.9);
      const roomInExam = Math.floor(Math.random() * (roomTotal - roomCheckedIn));
      const roomCompleted = Math.floor(Math.random() * (roomTotal - roomCheckedIn - roomInExam));
      const roomAbnormal = Math.floor(Math.random() * (roomTotal * 0.1));
      
      details.push({
        roomId: `room_${i + 1}`,
        roomName: `第${i + 1}考场`,
        status: {
          total: Math.max(1, roomTotal),
          checkedIn: Math.max(0, roomCheckedIn),
          inExam: Math.max(0, roomInExam),
          completed: Math.max(0, roomCompleted),
          abnormal: Math.max(0, roomAbnormal)
        }
      });
    }
    
    return {
      total,
      checkedIn: Math.max(0, checkedIn),
      inExam: Math.max(0, inExam),
      completed: Math.max(0, completed),
      abnormal: Math.max(0, abnormal),
      details
    };
  }

  /**
   * 生成考试时长数据
   * @returns {ExamDuration} 考试时长数据
   */
  static generateExamDuration() {
    const roomCount = Math.floor(Math.random() * 10) + 5;
    const rooms = [];
    
    for (let i = 0; i < roomCount; i++) {
      const elapsedTime = Math.floor(Math.random() * 120); // 已进行0-120分钟
      const remainingTime = Math.floor(Math.random() * 60) + 30; // 剩余30-90分钟
      const progress = Math.min(100, (elapsedTime / (elapsedTime + remainingTime)) * 100);
      const isWarning = remainingTime < 15; // 剩余时间少于15分钟警告
      
      rooms.push({
        roomId: `room_${i + 1}`,
        roomName: `第${i + 1}考场`,
        startTime: new Date(Date.now() - elapsedTime * 60 * 1000).toISOString(),
        elapsedTime,
        remainingTime,
        progress: Math.round(progress * 10) / 10,
        isWarning
      });
    }
    
    return { rooms };
  }

  /**
   * 生成异常统计数据
   * @returns {AbnormalStats} 异常统计数据
   */
  static generateAbnormalStats() {
    const abnormalTypes = [
      { type: '作弊嫌疑', count: 0 },
      { type: '设备故障', count: 0 },
      { type: '网络异常', count: 0 },
      { type: '身份验证失败', count: 0 },
      { type: '迟到早退', count: 0 },
      { type: '其他异常', count: 0 }
    ];
    
    let total = 0;
    
    // 生成各类型异常数量
    abnormalTypes.forEach(item => {
      item.count = Math.floor(Math.random() * 20);
      total += item.count;
    });
    
    // 计算百分比
    const byType = abnormalTypes.map(item => ({
      ...item,
      percentage: total > 0 ? Math.round((item.count / total) * 100) : 0
    }));
    
    // 生成最近异常记录
    const recent = [];
    const recentCount = Math.floor(Math.random() * 10) + 5;
    const statuses = ['pending', 'processing', 'resolved'];
    
    for (let i = 0; i < recentCount; i++) {
      const type = abnormalTypes[Math.floor(Math.random() * abnormalTypes.length)].type;
      const roomId = Math.floor(Math.random() * 10) + 1;
      
      recent.push({
        id: `abnormal_${Date.now()}_${i}`,
        type,
        description: `${type}事件，需要处理`,
        roomName: `第${roomId}考场`,
        timestamp: new Date(Date.now() - Math.random() * 60 * 60 * 1000).toISOString(),
        status: statuses[Math.floor(Math.random() * statuses.length)]
      });
    }
    
    return {
      total,
      byType,
      recent: recent.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    };
  }

  /**
   * 生成环境数据
   * @returns {EnvironmentData} 环境数据
   */
  static generateEnvironmentData() {
    const roomCount = Math.floor(Math.random() * 10) + 5;
    const rooms = [];
    
    for (let i = 0; i < roomCount; i++) {
      rooms.push({
        roomId: `room_${i + 1}`,
        roomName: `第${i + 1}考场`,
        temperature: Math.round((20 + Math.random() * 10) * 10) / 10, // 20-30度
        humidity: Math.round((40 + Math.random() * 30) * 10) / 10, // 40-70%
        noise: Math.round((30 + Math.random() * 20) * 10) / 10, // 30-50分贝
        light: Math.round((300 + Math.random() * 200) * 10) / 10, // 300-500勒克斯
        airQuality: Math.round((80 + Math.random() * 20) * 10) / 10, // 80-100空气质量指数
        timestamp: new Date().toISOString()
      });
    }
    
    // 生成趋势数据（最近24小时，每小时一个数据点）
    const trends = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      trends.push({
        timestamp: time.toISOString(),
        temperature: Math.round((22 + Math.random() * 6 - 3) * 10) / 10,
        humidity: Math.round((50 + Math.random() * 20 - 10) * 10) / 10,
        noise: Math.round((35 + Math.random() * 10 - 5) * 10) / 10
      });
    }
    
    return {
      rooms,
      trends
    };
  }

  /**
   * 生成公告数据
   * @returns {Array<{id: string, title: string, content: string, timestamp: string, priority: 'low'|'medium'|'high'}>} 公告数据
   */
  static generateAnnouncements() {
    const announcements = [];
    const titles = [
      '考试注意事项提醒',
      '系统维护通知',
      '考场纪律要求',
      '紧急情况处理',
      '考试时间调整',
      '设备使用说明'
    ];
    
    const priorities = ['low', 'medium', 'high'];
    
    for (let i = 0; i < 5; i++) {
      const title = titles[Math.floor(Math.random() * titles.length)];
      announcements.push({
        id: `announcement_${Date.now()}_${i}`,
        title,
        content: `这是${title}的具体内容，请相关人员注意查看并遵照执行。`,
        timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        priority: priorities[Math.floor(Math.random() * priorities.length)]
      });
    }
    
    return announcements.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  /**
   * 开始定时数据更新
   * @param {Function} callback - 数据更新回调函数
   * @param {number} interval - 更新间隔（毫秒）
   * @param {string} dataType - 数据类型
   * @returns {Function} 停止更新函数
   */
  static startDataUpdate(callback, interval, dataType) {
    const updateFunctions = {
      'examInfo': this.generateExamInfo,
      'studentStatus': this.generateStudentStatus,
      'examDuration': this.generateExamDuration,
      'abnormalStats': this.generateAbnormalStats,
      'environmentData': this.generateEnvironmentData,
      'announcements': this.generateAnnouncements
    };
    
    const updateFunc = updateFunctions[dataType];
    if (!updateFunc) {
      console.error(`Unknown data type: ${dataType}`);
      return () => {};
    }
    
    // 立即发送一次数据
    callback(updateFunc.call(this));
    
    // 设置定时更新
    const intervalId = setInterval(() => {
      callback(updateFunc.call(this));
    }, interval);
    
    // 返回停止函数
    return () => clearInterval(intervalId);
  }

  /**
   * 生成所有监控数据（一次性）
   * @returns {Object} 所有监控数据
   */
  static generateAllData() {
    return {
      examInfo: this.generateExamInfo(),
      studentStatus: this.generateStudentStatus(),
      examDuration: this.generateExamDuration(),
      abnormalStats: this.generateAbnormalStats(),
      environmentData: this.generateEnvironmentData(),
      announcements: this.generateAnnouncements()
    };
  }
}

export default MockDataGenerator;
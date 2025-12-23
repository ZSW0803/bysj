import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, Megaphone, Clock, AlertCircle, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react';

/**
 * 考场公告详情页面
 */
const Announcement = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { announcements } = state;
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', priority: 'medium' });

  const handleBack = () => {
    navigate('/');
  };

  const handleSelectAnnouncement = (announcement) => {
    setSelectedAnnouncement(announcement);
  };

  const handleCreateAnnouncement = () => {
    setFormData({ title: '', content: '', priority: 'medium' });
    setShowForm(true);
  };

  const handleEditAnnouncement = (announcement) => {
    setFormData({
      id: announcement.id,
      title: announcement.title,
      content: announcement.content,
      priority: announcement.priority
    });
    setShowForm(true);
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    // 这里可以添加保存逻辑
    setShowForm(false);
    setFormData({ title: '', content: '', priority: 'medium' });
  };

  const handleDeleteAnnouncement = (id) => {
    // 这里可以添加删除逻辑
    if (selectedAnnouncement && selectedAnnouncement.id === id) {
      setSelectedAnnouncement(null);
    }
  };

  // 获取优先级图标和颜色
  const getPriorityInfo = (priority) => {
    switch (priority) {
      case 'high':
        return { icon: <AlertCircle size={16} />, color: 'text-red-400', bgColor: 'bg-red-500 bg-opacity-20' };
      case 'medium':
        return { icon: <Clock size={16} />, color: 'text-yellow-400', bgColor: 'bg-yellow-500 bg-opacity-20' };
      case 'low':
        return { icon: <CheckCircle size={16} />, color: 'text-green-400', bgColor: 'bg-green-500 bg-opacity-20' };
      default:
        return { icon: <Clock size={16} />, color: 'text-gray-400', bgColor: 'bg-gray-500 bg-opacity-20' };
    }
  };

  if (!announcements) {
    return (
      <div className="min-h-screen app-bg flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-4">暂无公告数据</h2>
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

  return (
    <div className="min-h-screen app-bg p-6">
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
            className="card-elevated rounded-full p-3 text-primary-400 hover:text-primary-300 hover:border-primary-400 transition-all"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div>
            <h1 className="text-3xl font-bold text-white">考场公告详情</h1>
            <p className="text-cyan-400">公告管理和历史记录</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCreateAnnouncement}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus size={16} />
          <span>发布公告</span>
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* 左侧公告列表 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="card-elevated rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Megaphone className="mr-2 text-primary-400" size={20} />
              公告列表 ({announcements.length})
            </h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {announcements.map((announcement, index) => {
                const priorityInfo = getPriorityInfo(announcement.priority);
                const isSelected = selectedAnnouncement && selectedAnnouncement.id === announcement.id;
                
                return (
                  <motion.div
                    key={announcement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => handleSelectAnnouncement(announcement)}
                    className={`
                      card-elevated p-4 cursor-pointer transition-all rounded-xl
                      ${isSelected ? 'ring-1 ring-primary-400' : 'hover:border-primary-500'}
                    `}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2 flex-1">
                        <div className={`p-1 rounded ${priorityInfo.bgColor}`}>
                          {priorityInfo.icon}
                        </div>
                        <h3 className="text-white font-medium truncate flex-1">{announcement.title}</h3>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditAnnouncement(announcement);
                          }}
                          className="text-cyan-400 hover:text-cyan-300 p-1"
                        >
                          <Edit size={14} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAnnouncement(announcement.id);
                          }}
                          className="text-red-400 hover:text-red-300 p-1"
                        >
                          <Trash2 size={14} />
                        </motion.button>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-3 line-clamp-2">{announcement.content}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span className={priorityInfo.color}>
                        {announcement.priority === 'high' ? '高优先级' :
                         announcement.priority === 'medium' ? '中优先级' : '低优先级'}
                      </span>
                      <span>{new Date(announcement.timestamp).toLocaleString()}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* 右侧详情和操作 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          {/* 公告详情 */}
          <AnimatePresence mode="wait">
            {selectedAnnouncement ? (
              <motion.div
                key={selectedAnnouncement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card-elevated rounded-2xl p-6"
              >
                <h2 className="text-xl font-semibold text-white mb-4">公告详情</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">标题</label>
                    <p className="text-white">{selectedAnnouncement.title}</p>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">内容</label>
                    <p className="text-gray-300 leading-relaxed">{selectedAnnouncement.content}</p>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">优先级</label>
                    <div className="flex items-center space-x-2">
                      {getPriorityInfo(selectedAnnouncement.priority).icon}
                      <span className={getPriorityInfo(selectedAnnouncement.priority).color}>
                        {selectedAnnouncement.priority === 'high' ? '高优先级' :
                         selectedAnnouncement.priority === 'medium' ? '中优先级' : '低优先级'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">发布时间</label>
                    <p className="text-gray-300 text-sm">
                      {new Date(selectedAnnouncement.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card-elevated rounded-2xl p-6 text-center"
              >
                <Megaphone className="text-gray-500 mx-auto mb-3" size={48} />
                <p className="text-gray-400">选择一个公告查看详情</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 统计信息 */}
          <div className="card-elevated rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4">公告统计</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">总公告数</span>
                <span className="text-cyan-400 font-bold">{announcements.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">高优先级</span>
                <span className="text-red-400 font-bold">
                  {announcements.filter(a => a.priority === 'high').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">中优先级</span>
                <span className="text-yellow-400 font-bold">
                  {announcements.filter(a => a.priority === 'medium').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">低优先级</span>
                <span className="text-green-400 font-bold">
                  {announcements.filter(a => a.priority === 'low').length}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 公告表单模态框 */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="card-elevated rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-semibold text-white mb-4">
                {formData.id ? '编辑公告' : '发布公告'}
              </h2>
              <form onSubmit={handleSubmitForm} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">标题</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-primary-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">内容</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={4}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-primary-400 focus:outline-none resize-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">优先级</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-primary-400 focus:outline-none"
                  >
                    <option value="low">低优先级</option>
                    <option value="medium">中优先级</option>
                    <option value="high">高优先级</option>
                  </select>
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded transition-colors"
                  >
                    保存
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded transition-colors"
                  >
                    取消
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Announcement;

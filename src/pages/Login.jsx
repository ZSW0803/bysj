import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.username === 'admin' && form.password === 'admin') {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/', { replace: true });
    } else {
      setError('账号或密码错误');
    }
  };

  return (
    <div className="app-bg min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="card-elevated w-full max-w-md p-8 rounded-2xl"
      >
        <h1 className="text-2xl font-bold text-white mb-6 tracking-wide">运营数据中心登录</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">账号</label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-primary-400 focus:outline-none"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">密码</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:border-primary-400 focus:outline-none"
              placeholder="admin"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg transition-colors"
          >
            登录
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;

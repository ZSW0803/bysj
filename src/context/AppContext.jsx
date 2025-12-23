import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import MockDataGenerator from '../services/mockDataGenerator';

/**
 * 应用状态上下文
 */

// 初始状态
const initialState = {
  examInfo: null,
  studentStatus: null,
  examDuration: null,
  abnormalStats: null,
  environmentData: null,
  announcements: [],
  loading: true,
  error: null,
  dataUpdateIntervals: {},
  isAuthenticated: typeof localStorage !== 'undefined' ? localStorage.getItem('isAuthenticated') === 'true' : false,
  user: null
};

// 状态管理reducer
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_DATA':
      return {
        ...state,
        [action.payload.key]: action.payload.value,
        loading: false,
        error: null
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case 'SET_UPDATE_INTERVAL':
      return {
        ...state,
        dataUpdateIntervals: {
          ...state.dataUpdateIntervals,
          [action.payload.key]: action.payload.stopFn
        }
      };
    
    case 'CLEAR_UPDATE_INTERVAL':
      const newIntervals = { ...state.dataUpdateIntervals };
      if (newIntervals[action.payload]) {
        try { newIntervals[action.payload](); } catch {}
        delete newIntervals[action.payload];
      }
      return {
        ...state,
        dataUpdateIntervals: newIntervals
      };
    
    case 'CLEAR_ALL_INTERVALS':
      Object.values(state.dataUpdateIntervals).forEach(stopFn => {
        try { stopFn(); } catch {}
      });
      return {
        ...state,
        dataUpdateIntervals: {}
      };

    case 'LOGIN':
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('isAuthenticated', 'true');
      }
      return {
        ...state,
        isAuthenticated: true,
        user: { username: action.payload.username }
      };

    case 'LOGOUT':
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('isAuthenticated');
      }
      return {
        ...state,
        isAuthenticated: false,
        user: null
      };
    
    default:
      return state;
  }
}

// 创建上下文
const AppContext = createContext(null);

/**
 * 应用状态提供者组件
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 子组件
 */
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const startedRef = useRef(false);

  // 设置数据更新
  const setupDataUpdates = () => {
    // 考试基础信息 - 每30秒更新
    const examInfoStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'examInfo', value: data } }),
      30000,
      'examInfo'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'examInfo', stopFn: examInfoStop } });

    // 考生状态 - 每10秒更新
    const studentStatusStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'studentStatus', value: data } }),
      10000,
      'studentStatus'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'studentStatus', stopFn: studentStatusStop } });

    // 考试时长 - 每秒更新
    const examDurationStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'examDuration', value: data } }),
      1000,
      'examDuration'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'examDuration', stopFn: examDurationStop } });

    // 异常情况 - 每15秒更新
    const abnormalStatsStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'abnormalStats', value: data } }),
      15000,
      'abnormalStats'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'abnormalStats', stopFn: abnormalStatsStop } });

    // 环境数据 - 每5秒更新
    const environmentDataStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'environmentData', value: data } }),
      5000,
      'environmentData'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'environmentData', stopFn: environmentDataStop } });

    // 公告 - 每60秒更新
    const announcementsStop = MockDataGenerator.startDataUpdate(
      (data) => dispatch({ type: 'SET_DATA', payload: { key: 'announcements', value: data } }),
      60000,
      'announcements'
    );
    dispatch({ type: 'SET_UPDATE_INTERVAL', payload: { key: 'announcements', stopFn: announcementsStop } });
  };

  // 清理数据更新
  const cleanupDataUpdates = () => {
    dispatch({ type: 'CLEAR_ALL_INTERVALS' });
  };

  // 初始化数据
  useEffect(() => {
    const initializeData = async () => {
      try {
        if (startedRef.current) return;
        startedRef.current = true;
        dispatch({ type: 'SET_LOADING', payload: true });
        
        // 生成初始数据
        const allData = MockDataGenerator.generateAllData();
        
        // 设置初始数据
        Object.keys(allData).forEach(key => {
          dispatch({ type: 'SET_DATA', payload: { key, value: allData[key] } });
        });
        
        // 设置数据更新
        setupDataUpdates();
        
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      }
    };

    initializeData();

    // 清理函数
    return () => {
      cleanupDataUpdates();
      startedRef.current = false;
    };
  }, []);

  const value = {
    state,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * 使用应用状态上下文的钩子
 * @returns {Object} 应用状态上下文
 */
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export default AppContext;

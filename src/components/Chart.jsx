import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const darkElegantTheme = {
  color: ['#22d3ee', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'],
  backgroundColor: 'transparent',
  textStyle: { color: '#e5e7eb' },
  title: { textStyle: { color: '#e5e7eb' } },
  tooltip: {
    backgroundColor: 'rgba(12,18,28,0.85)',
    borderColor: 'rgba(34,211,238,0.3)',
    textStyle: { color: '#e5e7eb' }
  },
  axisPointer: {
    lineStyle: { color: '#22d3ee' },
    crossStyle: { color: '#22d3ee' },
    shadowStyle: { color: 'rgba(34,211,238,0.06)' }
  },
  grid: { containLabel: true },
  categoryAxis: {
    axisLine: { lineStyle: { color: '#93c5fd' } },
    axisTick: { lineStyle: { color: '#93c5fd' } },
    axisLabel: { color: '#cbd5e1' },
    splitLine: { show: false }
  },
  valueAxis: {
    axisLine: { lineStyle: { color: '#93c5fd' } },
    axisTick: { lineStyle: { color: '#93c5fd' } },
    axisLabel: { color: '#cbd5e1' },
    splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.15)' } }
  }
};

echarts.registerTheme('darkElegant', darkElegantTheme);

/**
 * 图表组件
 * @param {ChartProps} props - 图表属性
 */
const Chart = ({ data, type, options = {}, onHover }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // 初始化仅执行一次
  useEffect(() => {
    if (!chartRef.current || chartInstance.current) return;
    chartInstance.current = echarts.init(chartRef.current, 'darkElegant');

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, []);

  // 数据与配置变更时更新，不销毁实例
  useEffect(() => {
    if (!chartInstance.current) return;
    const chartOptions = generateChartOptions(type, data, options);
    chartInstance.current.setOption(chartOptions, true);
    if (onHover) {
      chartInstance.current.off('mouseover');
      chartInstance.current.on('mouseover', onHover);
    }
  }, [data, type, options, onHover]);

  return <div ref={chartRef} className="w-full h-full" />;
};

/**
 * 生成图表配置
 * @param {string} type - 图表类型
 * @param {any} data - 图表数据
 * @param {any} options - 自定义配置
 * @returns {any} ECharts配置
 */
function generateChartOptions(type, data, options) {
  const baseOptions = {
    backgroundColor: 'transparent',
    textStyle: {
      color: '#ffffff',
      fontSize: 12
    },
    grid: {
      top: 20,
      right: 10,
      bottom: 30,
      left: 40,
      containLabel: true
    }
  };

  switch (type) {
    case 'pie':
      return {
        ...baseOptions,
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        series: [{
          name: data.name || '数据',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '20',
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: data.data || []
        }],
        ...options
      };

    case 'bar':
      return {
        ...baseOptions,
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        xAxis: {
          type: 'category',
          data: data.categories || [],
          axisLine: {
            lineStyle: {
              color: '#ffffff'
            }
          },
          axisLabel: {
            rotate: 45
          }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: '#ffffff'
            }
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          }
        },
        series: [{
          data: data.data || [],
          type: 'bar',
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#06b6d4' },
              { offset: 1, color: '#0891b2' }
            ])
          }
        }],
        ...options
      };

    case 'gauge':
      return {
        ...baseOptions,
        series: [{
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          splitNumber: 8,
          axisLine: {
            lineStyle: {
              width: 6,
              color: [
                [0.25, '#7CFFB2'],
                [0.5, '#58D9F9'],
                [0.75, '#FDDD60'],
                [1, '#FF6E76']
              ]
            }
          },
          pointer: {
            icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
            length: '12%',
            width: 20,
            offsetCenter: [0, '-60%'],
            itemStyle: {
              color: 'auto'
            }
          },
          axisTick: {
            length: 12,
            lineStyle: {
              color: 'auto',
              width: 2
            }
          },
          splitLine: {
            length: 20,
            lineStyle: {
              color: 'auto',
              width: 5
            }
          },
          axisLabel: {
            color: '#464646',
            fontSize: 12,
            distance: -60,
            rotate: 'tangential',
            formatter: function (value) {
              if (value === 0) return '0%';
              if (value === 50) return '50%';
              if (value === 100) return '100%';
              return '';
            }
          },
          title: {
            offsetCenter: [0, '-20%'],
            fontSize: 16
          },
          detail: {
            fontSize: 24,
            offsetCenter: [0, '0%'],
            valueAnimation: true,
            formatter: function (value) {
              return Math.round(value) + '%';
            },
            color: 'auto'
          },
          data: data.data || []
        }],
        ...options
      };

    case 'line':
      return {
        ...baseOptions,
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: data.categories || [],
          axisLine: {
            lineStyle: {
              color: '#ffffff'
            }
          }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: '#ffffff'
            }
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          }
        },
        series: data.series?.map(series => ({
          ...series,
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: {
            width: 3
          },
          areaStyle: {
            opacity: 0.3
          }
        })) || [],
        ...options
      };

    default:
      return baseOptions;
  }
}

export default Chart;

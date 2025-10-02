import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const buildChartData = (data, dateKey, valueKey, forecast) => {
  // Копируем исторические данные
  const chartData = data.map(item => ({
    ...item,
    [valueKey]: Number(item[valueKey]),
    forecast: null,
  }));

  // Добавляем прогнозные точки
  if (forecast && forecast.length > 0) {
    let lastDate = data.length > 0 ? data[data.length - 1][dateKey] : 0;
    for (let i = 0; i < forecast.length; i++) {
      chartData.push({
        [dateKey]: `+${i + 1}`, // Можно придумать лейблы дат для прогноза
        [valueKey]: null,
        forecast: forecast[i],
      });
    }
  }
  return chartData;
};

const ForecastChart = ({ data, dateKey, valueKey, forecast }) => {
  const chartData = buildChartData(data, dateKey, valueKey, forecast);

  return (
    <div className="w-full h-[400px] bg-white rounded-xl shadow-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey={dateKey}
            angle={-45}
            textAnchor="end"
            height={70}
            tick={{ fontSize: 12 }}
          />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '10px'
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey={valueKey}
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6' }}
            name="Исторические данные"
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="forecast"
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#10b981' }}
            name="Прогноз"
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ForecastChart; 
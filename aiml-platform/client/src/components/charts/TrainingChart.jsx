import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const TrainingChart = ({ data, type = 'loss' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <p className="text-sm text-slate-400 font-medium italic">No training data available for this session.</p>
      </div>
    );
  }

  const isLoss = type === 'loss';
  const color = isLoss ? '#ef4444' : '#22c55e';
  const gradientId = `color${type}`;

  return (
    <div className="h-64 mt-4 relative group">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.15}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="epoch" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
            dx={-10}
            domain={isLoss ? [0, 'auto'] : [0, 1]}
          />
          <Tooltip 
            contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '12px', 
                border: '1px solid #e2e8f0', 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                padding: '8px 12px'
            }} 
            labelStyle={{ fontWeight: 800, marginBottom: '4px', fontSize: '10px', color: '#64748b', textTransform: 'uppercase' }}
            itemStyle={{ fontSize: '12px', fontWeight: 700, padding: '2px 0' }}
          />
          <Area 
            type="monotone" 
            dataKey={type} 
            stroke={color} 
            strokeWidth={3}
            fillOpacity={1} 
            fill={`url(#${gradientId})`} 
            animationDuration={1500}
            activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2, shadow: '0 0 10px rgba(0,0,0,0.5)' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrainingChart;

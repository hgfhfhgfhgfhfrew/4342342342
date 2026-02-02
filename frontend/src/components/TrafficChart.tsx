import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { TrafficData } from '../types';

interface TrafficChartProps {
  data: TrafficData[];
  period: 'day' | 'week' | 'month';
}

const TrafficChart = ({ data, period }: TrafficChartProps) => {
  const formatXAxis = (timestamp: string) => {
    const date = new Date(timestamp);
    if (period === 'day') {
      return format(date, 'HH:mm');
    }
    return format(date, 'MMM dd');
  };

  const chartData = data.map(item => ({
    ...item,
    time: formatXAxis(item.timestamp)
  }));

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Traffic Overview</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#9CA3AF"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#F3F4F6'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="normalTraffic" 
            stroke="#10B981" 
            strokeWidth={2}
            name="Normal Traffic"
            dot={false}
          />
          <Line 
            type="monotone" 
            dataKey="blockedTraffic" 
            stroke="#EF4444" 
            strokeWidth={2}
            name="Blocked Traffic"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficChart;

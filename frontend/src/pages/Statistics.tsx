import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Layout from '../components/Layout';
import TrafficChart from '../components/TrafficChart';
import { statsAPI } from '../services/api';
import { TrafficData, AttackByType, TopIpSource } from '../types';
import toast from 'react-hot-toast';

const Statistics = () => {
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [attacksByType, setAttacksByType] = useState<AttackByType[]>([]);
  const [topIps, setTopIps] = useState<TopIpSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, [period]);

  const loadStatistics = async () => {
    try {
      const [trafficRes, typeRes, ipsRes] = await Promise.all([
        statsAPI.getTraffic(period),
        statsAPI.getByType(),
        statsAPI.getTopIps()
      ]);

      setTrafficData(trafficRes.data);
      setAttacksByType(typeRes.data);
      setTopIps(ipsRes.data);
    } catch (error) {
      toast.error('Failed to load statistics');
    } finally {
      setIsLoading(false);
    }
  };

  const exportToCSV = () => {
    const csvData = [
      ['Timestamp', 'Normal Traffic', 'Blocked Traffic'],
      ...trafficData.map(row => [
        row.timestamp,
        row.normalTraffic,
        row.blockedTraffic
      ])
    ];

    const csv = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traffic-stats-${period}-${Date.now()}.csv`;
    a.click();
    toast.success('Statistics exported!');
  };

  const COLORS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            {(['day', 'week', 'month'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  period === p
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-700'
                }`}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          <button onClick={exportToCSV} className="btn btn-primary">
            Export CSV
          </button>
        </div>

        <TrafficChart data={trafficData} period={period} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Attacks by Type
            </h3>
            
            {attacksByType.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={attacksByType}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ type, percentage }) => `${type}: ${percentage}%`}
                  >
                    {attacksByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No attack data available
              </div>
            )}
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Top 10 Attack Sources
            </h3>
            
            <div className="space-y-3">
              {topIps.map((ip, index) => (
                <div key={ip.ip} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary-600 text-white rounded-full text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-mono text-sm font-medium text-gray-900 dark:text-white">{ip.ip}</p>
                      {ip.location && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">{ip.location}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {ip.count.toLocaleString()} attacks
                    </p>
                    <span className={`text-xs ${ip.blocked ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                      {ip.blocked ? 'Blocked' : 'Active'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {topIps.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No IP data available
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Statistics;

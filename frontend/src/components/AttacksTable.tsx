import { format } from 'date-fns';
import { Shield, ShieldAlert } from 'lucide-react';
import { Attack, AttackType } from '../types';

interface AttacksTableProps {
  attacks: Attack[];
  onBlockIp?: (attackId: string) => void;
}

const AttacksTable = ({ attacks, onBlockIp }: AttacksTableProps) => {
  const getAttackTypeColor = (type: AttackType) => {
    const colors = {
      [AttackType.DDOS]: 'badge-danger',
      [AttackType.BOT]: 'badge-warning',
      [AttackType.BRUTE_FORCE]: 'badge-danger',
      [AttackType.SQL_INJECTION]: 'badge-danger',
      [AttackType.XSS]: 'badge-warning',
      [AttackType.CSRF]: 'badge-warning',
      [AttackType.FLOOD]: 'badge-danger',
      [AttackType.SLOWLORIS]: 'badge-danger'
    };
    return colors[type] || 'badge-info';
  };

  return (
    <div className="card overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-dark-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Attacks</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-dark-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Source IP
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Domain
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Requests
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-dark-900 divide-y divide-gray-200 dark:divide-dark-800">
            {attacks.map((attack) => (
              <tr key={attack._id} className="hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {format(new Date(attack.timestamp), 'MMM dd, HH:mm:ss')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`badge ${getAttackTypeColor(attack.type)}`}>
                    {attack.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-gray-100">
                  {attack.sourceIp}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {attack.domainId?.domain || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                  {attack.requestCount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {attack.isBlocked ? (
                    <span className="inline-flex items-center space-x-1 text-red-600 dark:text-red-400">
                      <ShieldAlert className="w-4 h-4" />
                      <span className="text-sm font-medium">Blocked</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1 text-green-600 dark:text-green-400">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm font-medium">Active</span>
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {!attack.isBlocked && onBlockIp && (
                    <button
                      onClick={() => onBlockIp(attack._id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium"
                    >
                      Block IP
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {attacks.length === 0 && (
        <div className="p-12 text-center">
          <Shield className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No attacks detected</p>
        </div>
      )}
    </div>
  );
};

export default AttacksTable;

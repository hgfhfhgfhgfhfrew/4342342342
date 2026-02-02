import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import Layout from '../components/Layout';
import { settingsAPI } from '../services/api';
import { Settings as SettingsType, ProtectionMethod } from '../types';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState<SettingsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data } = await settingsAPI.get();
      setSettings(data);
    } catch (error) {
      toast.error('Failed to load settings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!settings) return;
    
    setIsSaving(true);
    try {
      await settingsAPI.update(settings);
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const toggleProtectionMethod = (method: ProtectionMethod) => {
    if (!settings) return;
    
    const methods = settings.protectionMethods.includes(method)
      ? settings.protectionMethods.filter(m => m !== method)
      : [...settings.protectionMethods, method];
    
    setSettings({ ...settings, protectionMethods: methods });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  if (!settings) return null;

  return (
    <Layout>
      <div className="max-w-4xl space-y-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Attack Detection Thresholds
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Request Threshold
              </label>
              <input
                type="number"
                min="1"
                value={settings.requestThreshold}
                onChange={(e) => setSettings({ ...settings, requestThreshold: parseInt(e.target.value) })}
                className="input"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Maximum requests before triggering protection
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Time Window (seconds)
              </label>
              <input
                type="number"
                min="1"
                value={settings.timeWindowSeconds}
                onChange={(e) => setSettings({ ...settings, timeWindowSeconds: parseInt(e.target.value) })}
                className="input"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Time window for counting requests
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Protection Methods
          </h3>

          <div className="space-y-3">
            {Object.values(ProtectionMethod).map((method) => (
              <label
                key={method}
                className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={settings.protectionMethods.includes(method)}
                  onChange={() => toggleProtectionMethod(method)}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-gray-900 dark:text-white">{method}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Notification Settings
          </h3>

          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Enable email notifications
              </span>
            </label>

            {settings.emailNotifications && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notification Email
                </label>
                <input
                  type="email"
                  value={settings.notificationEmail || ''}
                  onChange={(e) => setSettings({ ...settings, notificationEmail: e.target.value })}
                  className="input"
                  placeholder="notifications@example.com"
                />
              </div>
            )}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Advanced Settings
          </h3>

          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={settings.autoBlock}
                onChange={(e) => setSettings({ ...settings, autoBlock: e.target.checked })}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-900 dark:text-white block">
                  Auto-block malicious IPs
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Automatically block IPs that exceed thresholds
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn btn-primary inline-flex items-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;

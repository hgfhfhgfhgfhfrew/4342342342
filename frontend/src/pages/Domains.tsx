import { useEffect, useState } from 'react';
import { Plus, Globe, Trash2, Shield, ShieldOff } from 'lucide-react';
import { format } from 'date-fns';
import Layout from '../components/Layout';
import { domainAPI } from '../services/api';
import { Domain } from '../types';
import toast from 'react-hot-toast';

const Domains = () => {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    domain: '',
    ipAddress: ''
  });

  useEffect(() => {
    loadDomains();
  }, []);

  const loadDomains = async () => {
    try {
      const { data } = await domainAPI.getAll();
      setDomains(data);
    } catch (error) {
      toast.error('Failed to load domains');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await domainAPI.create(formData);
      toast.success('Domain added successfully!');
      setShowAddModal(false);
      setFormData({ domain: '', ipAddress: '' });
      loadDomains();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to add domain');
    }
  };

  const handleToggleProtection = async (id: string) => {
    try {
      await domainAPI.toggleProtection(id);
      toast.success('Protection status updated!');
      loadDomains();
    } catch (error) {
      toast.error('Failed to update protection');
    }
  };

  const handleDeleteDomain = async (id: string) => {
    if (!confirm('Are you sure you want to delete this domain?')) return;
    
    try {
      await domainAPI.delete(id);
      toast.success('Domain deleted successfully!');
      loadDomains();
    } catch (error) {
      toast.error('Failed to delete domain');
    }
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

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Protected Domains</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary inline-flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Domain</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain) => (
            <div key={domain._id} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${domain.isProtected ? 'bg-green-100 dark:bg-green-900/20' : 'bg-gray-100 dark:bg-gray-800'}`}>
                    <Globe className={`w-6 h-6 ${domain.isProtected ? 'text-green-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{domain.domain}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">{domain.ipAddress}</p>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDeleteDomain(domain._id)}
                  className="text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                  <span className={`badge ${domain.isProtected ? 'badge-success' : 'badge-danger'}`}>
                    {domain.isProtected ? 'Protected' : 'Unprotected'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Last Activity:</span>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {format(new Date(domain.lastActivity), 'MMM dd, HH:mm')}
                  </span>
                </div>

                <button
                  onClick={() => handleToggleProtection(domain._id)}
                  className={`w-full btn ${domain.isProtected ? 'btn-secondary' : 'btn-primary'} flex items-center justify-center space-x-2`}
                >
                  {domain.isProtected ? (
                    <>
                      <ShieldOff className="w-4 h-4" />
                      <span>Disable Protection</span>
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4" />
                      <span>Enable Protection</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {domains.length === 0 && (
          <div className="card p-12 text-center">
            <Globe className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No domains added</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Add your first domain to start protection</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Domain</span>
            </button>
          </div>
        )}

        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-dark-900 rounded-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Add New Domain</h3>
              
              <form onSubmit={handleAddDomain} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Domain Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.domain}
                    onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                    className="input"
                    placeholder="example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    IP Address
                  </label>
                  <input
                    type="text"
                    required
                    pattern="^(\d{1,3}\.){3}\d{1,3}$"
                    value={formData.ipAddress}
                    onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                    className="input"
                    placeholder="192.168.1.1"
                  />
                </div>

                <div className="flex space-x-3">
                  <button type="submit" className="btn btn-primary flex-1">
                    Add Domain
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Domains;

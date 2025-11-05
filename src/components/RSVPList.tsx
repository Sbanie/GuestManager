import { useState, useEffect } from 'react';
import { Search, Filter, Eye } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { getStatusColor, getTierDisplayName, getMarchRoleDisplayName, formatDateTime } from '../lib/utils';
import type { Database } from '../lib/database.types';

type RSVP = Database['public']['Tables']['rsvps']['Row'];

export default function RSVPList() {
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [filteredRsvps, setFilteredRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEvent, setFilterEvent] = useState<'all' | 'gala' | 'march'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'confirmed' | 'pending' | 'declined'>('all');
  const [selectedRsvp, setSelectedRsvp] = useState<RSVP | null>(null);

  useEffect(() => {
    loadRsvps();
  }, []);

  useEffect(() => {
    filterRsvps();
  }, [rsvps, searchTerm, filterEvent, filterStatus]);

  async function loadRsvps() {
    try {
      const { data, error } = await supabase
        .from('rsvps')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRsvps(data || []);
    } catch (error) {
      console.error('Error loading RSVPs:', error);
    } finally {
      setLoading(false);
    }
  }

  function filterRsvps() {
    let filtered = [...rsvps];

    if (searchTerm) {
      filtered = filtered.filter(rsvp =>
        rsvp.guest_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rsvp.guest_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rsvp.organization?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterEvent === 'gala') {
      filtered = filtered.filter(rsvp => rsvp.attending_gala);
    } else if (filterEvent === 'march') {
      filtered = filtered.filter(rsvp => rsvp.attending_march);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(rsvp => rsvp.status === filterStatus);
    }

    setFilteredRsvps(filtered);
  }

  async function updateStatus(id: string, status: 'confirmed' | 'pending' | 'declined' | 'cancelled') {
    try {
      const { error } = await supabase
        .from('rsvps')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      loadRsvps();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">RSVP Management</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, email, or organization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterEvent}
              onChange={(e) => setFilterEvent(e.target.value as any)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Events</option>
              <option value="gala">Gala Dinner Only</option>
              <option value="march">March Only</option>
            </select>
          </div>

          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="declined">Declined</option>
            </select>
          </div>
        </div>

        <div className="text-sm text-gray-600 mb-4">
          Showing {filteredRsvps.length} of {rsvps.length} RSVPs
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Guest</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Organization</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Events</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Registered</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredRsvps.map((rsvp) => (
                <tr key={rsvp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{rsvp.guest_name}</p>
                      <p className="text-sm text-gray-600">{rsvp.guest_email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {rsvp.organization || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {rsvp.attending_gala && (
                        <div className="text-sm">
                          <span className="font-medium">Gala:</span>{' '}
                          <span style={{ color: rsvp.gala_tier === 'platinum' ? '#D4AF37' : rsvp.gala_tier === 'gold' ? '#1E3A8A' : '#9CA3AF' }}>
                            {getTierDisplayName(rsvp.gala_tier || '')}
                          </span>
                        </div>
                      )}
                      {rsvp.attending_march && (
                        <div className="text-sm">
                          <span className="font-medium">March:</span> {getMarchRoleDisplayName(rsvp.march_role || '')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={rsvp.status}
                      onChange={(e) => updateStatus(rsvp.id, e.target.value as any)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border-0 ${getStatusColor(rsvp.status)}`}
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="pending">Pending</option>
                      <option value="declined">Declined</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {formatDateTime(rsvp.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedRsvp(rsvp)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRsvp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">RSVP Details</h2>
                <button
                  onClick={() => setSelectedRsvp(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-1">Guest Information</h3>
                  <p className="text-lg font-medium">{selectedRsvp.guest_name}</p>
                  <p className="text-gray-600">{selectedRsvp.guest_email}</p>
                  {selectedRsvp.guest_phone && <p className="text-gray-600">{selectedRsvp.guest_phone}</p>}
                  {selectedRsvp.organization && <p className="text-gray-600">{selectedRsvp.organization}</p>}
                </div>

                {selectedRsvp.attending_gala && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-1">Gala Dinner</h3>
                    <p>Tier: <span className="font-medium">{getTierDisplayName(selectedRsvp.gala_tier || '')}</span></p>
                  </div>
                )}

                {selectedRsvp.attending_march && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-1">Men Unite March</h3>
                    <p>Role: <span className="font-medium">{getMarchRoleDisplayName(selectedRsvp.march_role || '')}</span></p>
                    <p>Delegation Size: <span className="font-medium">{selectedRsvp.delegation_size}</span></p>
                    {selectedRsvp.transport_option && (
                      <p>Transport: <span className="font-medium">{selectedRsvp.transport_option === 'provided' ? 'Transport Provided' : 'Own Transport'}</span></p>
                    )}
                  </div>
                )}

                {selectedRsvp.dietary_requirements && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-1">Dietary Requirements</h3>
                    <p className="text-gray-700">{selectedRsvp.dietary_requirements}</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-1">QR Code</h3>
                  <p className="font-mono text-sm bg-gray-100 p-2 rounded">{selectedRsvp.qr_code}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-1">Status</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedRsvp.status)}`}>
                    {selectedRsvp.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

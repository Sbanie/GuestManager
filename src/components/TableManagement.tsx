import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type RSVP = Database['public']['Tables']['rsvps']['Row'];

interface TierCapacity {
  total_tables: number;
  allocated_tables: number;
  available_tables: number;
  total_seats: number;
  allocated_seats: number;
  available_seats: number;
}

export default function TableManagement() {
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [tierCapacity, setTierCapacity] = useState<Record<string, TierCapacity>>({});
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const { data: rsvpsData, error: rsvpsError } = await supabase
        .from('rsvps')
        .select('*')
        .eq('attending_gala', true)
        .in('status', ['confirmed', 'pending'])
        .order('allocated_table_number');

      if (rsvpsError) throw rsvpsError;

      const tiers = ['platinum', 'gold', 'silver'];
      const capacityData: Record<string, TierCapacity> = {};

      for (const tier of tiers) {
        const { data, error } = await supabase
          .rpc('get_tier_capacity', { tier_name: tier });

        if (!error && data && data.length > 0) {
          capacityData[tier] = data[0];
        }
      }

      setRsvps(rsvpsData || []);
      setTierCapacity(capacityData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const tierInfo = {
    platinum: {
      name: 'Platinum',
      color: '#D4AF37',
      tableRange: '1-10'
    },
    gold: {
      name: 'Gold',
      color: '#1E3A8A',
      tableRange: '11-30'
    },
    silver: {
      name: 'Silver',
      color: '#9CA3AF',
      tableRange: '31-40'
    }
  };

  const groupedRsvps = {
    platinum: rsvps.filter(r => r.gala_tier === 'platinum'),
    gold: rsvps.filter(r => r.gala_tier === 'gold'),
    silver: rsvps.filter(r => r.gala_tier === 'silver')
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Table Management</h1>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800">
          <strong>Note:</strong> Each RSVP automatically allocates 1 full table (10 seats). Tables are assigned sequentially within each tier.
        </p>
      </div>

      {Object.entries(tierInfo).map(([tierKey, info]) => {
        const capacity = tierCapacity[tierKey];
        const tierRsvps = groupedRsvps[tierKey as keyof typeof groupedRsvps];

        if (!capacity) return null;

        const fillPercentage = (capacity.allocated_tables / capacity.total_tables) * 100;

        return (
          <div key={tierKey} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-bold" style={{ color: info.color }}>
                  {info.name} Tier
                </h2>
                <p className="text-sm text-gray-600">Tables {info.tableRange}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">
                  {capacity.allocated_tables} / {capacity.total_tables}
                </p>
                <p className="text-sm text-gray-600">Tables Allocated</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Capacity</span>
                <span>{capacity.allocated_seats} / {capacity.total_seats} seats</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-300"
                  style={{
                    width: `${fillPercentage}%`,
                    backgroundColor: info.color
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{capacity.available_tables} tables available</span>
                <span>{fillPercentage.toFixed(1)}% full</span>
              </div>
            </div>

            {tierRsvps.length > 0 && (
              <div>
                <button
                  onClick={() => setSelectedTier(selectedTier === tierKey ? null : tierKey)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-3"
                >
                  {selectedTier === tierKey ? 'Hide' : 'Show'} Allocated Tables ({tierRsvps.length})
                </button>

                {selectedTier === tierKey && (
                  <div className="mt-3 border-t pt-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b">
                            <th className="px-3 py-2 text-left font-semibold text-gray-700">Table #</th>
                            <th className="px-3 py-2 text-left font-semibold text-gray-700">Guest Name</th>
                            <th className="px-3 py-2 text-left font-semibold text-gray-700">Email</th>
                            <th className="px-3 py-2 text-left font-semibold text-gray-700">Organization</th>
                            <th className="px-3 py-2 text-left font-semibold text-gray-700">Seats</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {tierRsvps.map((rsvp) => (
                            <tr key={rsvp.id} className="hover:bg-gray-50">
                              <td className="px-3 py-2">
                                <span className="font-mono font-semibold" style={{ color: info.color }}>
                                  {rsvp.allocated_table_number || 'N/A'}
                                </span>
                              </td>
                              <td className="px-3 py-2 font-medium text-gray-900">{rsvp.guest_name}</td>
                              <td className="px-3 py-2 text-gray-600">{rsvp.guest_email}</td>
                              <td className="px-3 py-2 text-gray-600">{rsvp.organization || '-'}</td>
                              <td className="px-3 py-2 text-gray-600">10</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

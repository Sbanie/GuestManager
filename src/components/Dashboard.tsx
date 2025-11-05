import { useState, useEffect } from 'react';
import { Users, Calendar, CheckCircle, Clock, Download } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { downloadCSV } from '../lib/utils';

interface DashboardStats {
  total_rsvps: number;
  gala_attendees: number;
  march_attendees: number;
  both_events: number;
  confirmed: number;
  pending: number;
  platinum_count: number;
  gold_count: number;
  silver_count: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    total_rsvps: 0,
    gala_attendees: 0,
    march_attendees: 0,
    both_events: 0,
    confirmed: 0,
    pending: 0,
    platinum_count: 0,
    gold_count: 0,
    silver_count: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const { data: rsvps, error } = await supabase
        .from('rsvps')
        .select('*');

      if (error) throw error;

      const totalMarchAttendees = rsvps
        .filter(r => r.attending_march)
        .reduce((sum, r) => sum + (r.delegation_size || 1), 0);

      const stats: DashboardStats = {
        total_rsvps: rsvps.length,
        gala_attendees: rsvps.filter(r => r.attending_gala).length,
        march_attendees: totalMarchAttendees,
        both_events: rsvps.filter(r => r.attending_gala && r.attending_march).length,
        confirmed: rsvps.filter(r => r.status === 'confirmed').length,
        pending: rsvps.filter(r => r.status === 'pending').length,
        platinum_count: rsvps.filter(r => r.gala_tier === 'platinum').length,
        gold_count: rsvps.filter(r => r.gala_tier === 'gold').length,
        silver_count: rsvps.filter(r => r.gala_tier === 'silver').length
      };

      setStats(stats);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  async function exportData() {
    try {
      const { data: rsvps, error } = await supabase
        .from('rsvps')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const exportData = rsvps.map(rsvp => ({
        Name: rsvp.guest_name,
        Email: rsvp.guest_email,
        Phone: rsvp.guest_phone || '',
        Organization: rsvp.organization || '',
        'Gala Dinner': rsvp.attending_gala ? 'Yes' : 'No',
        'Gala Tier': rsvp.gala_tier || '',
        'March': rsvp.attending_march ? 'Yes' : 'No',
        'March Role': rsvp.march_role || '',
        'Delegation Size': rsvp.delegation_size,
        Status: rsvp.status,
        'QR Code': rsvp.qr_code,
        'Registration Date': new Date(rsvp.created_at).toLocaleDateString()
      }));

      downloadCSV(exportData, `rsvp-export-${new Date().toISOString().split('T')[0]}`);
    } catch (error) {
      console.error('Error exporting data:', error);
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
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <button
          onClick={exportData}
          className="flex items-center space-x-2 bg-gradient-to-r from-[#5B1E8C] to-[#7B2D9E] hover:from-[#7B2D9E] hover:to-[#5B1E8C] text-white px-4 py-2 rounded-lg transition"
        >
          <Download className="w-4 h-4" />
          <span>Export Data</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total RSVPs</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total_rsvps}</p>
            </div>
            <div className="bg-[#F7A541] bg-opacity-20 p-3 rounded-full">
              <Users className="w-6 h-6 text-[#5B1E8C]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Confirmed</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.confirmed}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Both Events</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.both_events}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">
              <Calendar className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Gala Dinner</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Attendees</span>
              <span className="text-2xl font-bold">{stats.gala_attendees}</span>
            </div>
            <div className="h-px bg-gray-200"></div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#D4AF37' }}></span>
                  <span className="text-gray-700">Platinum</span>
                </span>
                <span className="font-semibold">{stats.platinum_count} / 10 tables</span>
              </div>
              <div className="text-xs text-gray-500 ml-5">
                {stats.platinum_count * 10} / 100 seats
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#1E3A8A' }}></span>
                  <span className="text-gray-700">Gold</span>
                </span>
                <span className="font-semibold">{stats.gold_count} / 20 tables</span>
              </div>
              <div className="text-xs text-gray-500 ml-5">
                {stats.gold_count * 10} / 200 seats
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9CA3AF' }}></span>
                  <span className="text-gray-700">Silver</span>
                </span>
                <span className="font-semibold">{stats.silver_count} / 10 tables</span>
              </div>
              <div className="text-xs text-gray-500 ml-5">
                {stats.silver_count * 10} / 100 seats
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Men Unite March</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Participants</span>
              <span className="text-2xl font-bold">{stats.march_attendees}</span>
            </div>
            <div className="h-px bg-gray-200"></div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Capacity</span>
                <span className="font-semibold">{stats.march_attendees} / 5,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#5B1E8C] to-[#7B2D9E] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(stats.march_attendees / 5000) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { generateQRCode } from '../lib/utils';
import type { TierName, MarchRole, TransportOption } from '../lib/database.types';

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    organization: '',
    attending_gala: false,
    attending_march: false,
    gala_tier: '' as TierName | '',
    march_role: '' as MarchRole | '',
    delegation_size: 1,
    transport_option: '' as TransportOption | '',
    dietary_requirements: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.attending_gala && !formData.attending_march) {
      setError('Please select at least one event to attend');
      setLoading(false);
      return;
    }

    if (formData.attending_gala && !formData.gala_tier) {
      setError('Please select a tier for the Gala Dinner');
      setLoading(false);
      return;
    }

    if (formData.attending_march && !formData.march_role) {
      setError('Please select your role for the March');
      setLoading(false);
      return;
    }

    try {
      if (formData.attending_gala) {
        const { data: availabilityCheck, error: availabilityError } = await supabase
          .rpc('check_tier_availability', { tier_name: formData.gala_tier });

        if (availabilityError) throw availabilityError;

        if (!availabilityCheck) {
          setError(`Sorry, the ${formData.gala_tier} tier is fully booked. Please select a different tier.`);
          setLoading(false);
          return;
        }
      }

      const qr_code = generateQRCode();

      let allocatedTable = null;
      if (formData.attending_gala) {
        const { data: tableNumber, error: tableError } = await supabase
          .rpc('get_next_available_table', { tier_name: formData.gala_tier });

        if (tableError) throw tableError;
        allocatedTable = tableNumber;
      }

      const { error: insertError } = await supabase
        .from('rsvps')
        .insert({
          guest_name: formData.guest_name,
          guest_email: formData.guest_email,
          guest_phone: formData.guest_phone || null,
          organization: formData.organization || null,
          attending_gala: formData.attending_gala,
          attending_march: formData.attending_march,
          gala_tier: formData.attending_gala ? (formData.gala_tier as TierName) : null,
          march_role: formData.attending_march ? (formData.march_role as MarchRole) : null,
          delegation_size: formData.delegation_size,
          transport_option: formData.attending_march && formData.transport_option ? (formData.transport_option as TransportOption) : null,
          dietary_requirements: formData.dietary_requirements || null,
          status: 'confirmed',
          qr_code,
          confirmation_sent_at: new Date().toISOString(),
          allocated_table_number: allocatedTable
        });

      if (insertError) throw insertError;

      setSuccess(true);
      setFormData({
        guest_name: '',
        guest_email: '',
        guest_phone: '',
        organization: '',
        attending_gala: false,
        attending_march: false,
        gala_tier: '',
        march_role: '',
        delegation_size: 1,
        transport_option: '',
        dietary_requirements: ''
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">RSVP for Events 2025</h2>
        <p className="text-gray-600">Leading With Humanity to End GBVF</p>
      </div>

      {success && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-semibold">Registration Successful!</p>
          <p className="text-green-700 text-sm mt-1">
            A confirmation email with your QR code has been sent to {formData.guest_email}
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Information</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.guest_name}
              onChange={(e) => setFormData({ ...formData, guest_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.guest_email}
              onChange={(e) => setFormData({ ...formData, guest_email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.guest_phone}
              onChange={(e) => setFormData({ ...formData, guest_phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organization
            </label>
            <input
              type="text"
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Event Selection</h3>

          <div className="space-y-3">
            <label className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.attending_gala}
                onChange={(e) => setFormData({ ...formData, attending_gala: e.target.checked })}
                className="mt-1"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">Business Unite Against GBVF Gala Dinner</p>
                <p className="text-sm text-gray-600">28 November 2025 - Johannesburg</p>
              </div>
            </label>

            {formData.attending_gala && (
              <div className="ml-8 space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Tier <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label className="flex items-start space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="gala_tier"
                      value="platinum"
                      checked={formData.gala_tier === 'platinum'}
                      onChange={(e) => setFormData({ ...formData, gala_tier: e.target.value as TierName })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <span className="font-medium" style={{ color: '#D4AF37' }}>Platinum</span>
                      <span className="text-sm text-gray-600 ml-2">(1 Table - 10 Seats)</span>
                      <p className="text-xs text-gray-500 mt-1">10 tables available (Tables 1-10)</p>
                    </div>
                  </label>
                  <label className="flex items-start space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="gala_tier"
                      value="gold"
                      checked={formData.gala_tier === 'gold'}
                      onChange={(e) => setFormData({ ...formData, gala_tier: e.target.value as TierName })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <span className="font-medium" style={{ color: '#1E3A8A' }}>Gold</span>
                      <span className="text-sm text-gray-600 ml-2">(1 Table - 10 Seats)</span>
                      <p className="text-xs text-gray-500 mt-1">20 tables available (Tables 11-30)</p>
                    </div>
                  </label>
                  <label className="flex items-start space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="gala_tier"
                      value="silver"
                      checked={formData.gala_tier === 'silver'}
                      onChange={(e) => setFormData({ ...formData, gala_tier: e.target.value as TierName })}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <span className="font-medium" style={{ color: '#9CA3AF' }}>Silver</span>
                      <span className="text-sm text-gray-600 ml-2">(1 Table - 10 Seats)</span>
                      <p className="text-xs text-gray-500 mt-1">10 tables available (Tables 31-40)</p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            <label className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.attending_march}
                onChange={(e) => setFormData({ ...formData, attending_march: e.target.checked })}
                className="mt-1"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">Men Unite Against GBVF March</p>
                <p className="text-sm text-gray-600">29 November 2025 - Soweto, Johannesburg</p>
              </div>
            </label>

            {formData.attending_march && (
              <div className="ml-8 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.march_role}
                    onChange={(e) => setFormData({ ...formData, march_role: e.target.value as MarchRole })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5B1E8C] focus:border-[#5B1E8C]"
                  >
                    <option value="">Select role</option>
                    <option value="civil_society">Civil Society</option>
                    <option value="faith_based">Faith-Based Organization</option>
                    <option value="student_group">Student Group</option>
                    <option value="amabutho">Amabutho</option>
                    <option value="corporate">Corporate</option>
                    <option value="individual">Individual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Delegation Size
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.delegation_size}
                    onChange={(e) => setFormData({ ...formData, delegation_size: parseInt(e.target.value) || 1 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5B1E8C] focus:border-[#5B1E8C]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Transport Option
                  </label>
                  <select
                    value={formData.transport_option}
                    onChange={(e) => setFormData({ ...formData, transport_option: e.target.value as TransportOption })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5B1E8C] focus:border-[#5B1E8C]"
                  >
                    <option value="">Select option</option>
                    <option value="provided">Transport Provided</option>
                    <option value="own">Own Transport</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Additional Information</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dietary Requirements
            </label>
            <textarea
              value={formData.dietary_requirements}
              onChange={(e) => setFormData({ ...formData, dietary_requirements: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5B1E8C] focus:border-[#5B1E8C]"
              placeholder="Please specify any dietary requirements or allergies"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#5B1E8C] to-[#7B2D9E] hover:from-[#7B2D9E] hover:to-[#5B1E8C] text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Submit RSVP'}
        </button>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { QrCode, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function CheckIn() {
  const { profile } = useAuth();
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [guestInfo, setGuestInfo] = useState<any>(null);

  async function handleCheckIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setGuestInfo(null);

    try {
      const { data: rsvp, error: rsvpError } = await supabase
        .from('rsvps')
        .select('*')
        .eq('qr_code', qrCode.trim().toUpperCase())
        .maybeSingle();

      if (rsvpError) throw rsvpError;

      if (!rsvp) {
        setMessage({ type: 'error', text: 'Invalid QR code. Guest not found.' });
        return;
      }

      if (rsvp.status !== 'confirmed') {
        setMessage({ type: 'error', text: `This RSVP is ${rsvp.status}. Only confirmed guests can check in.` });
        return;
      }

      setGuestInfo(rsvp);

      const eventIds = [];
      if (rsvp.attending_gala) eventIds.push('00000000-0000-0000-0000-000000000001');
      if (rsvp.attending_march) eventIds.push('00000000-0000-0000-0000-000000000002');

      for (const eventId of eventIds) {
        const { data: existingCheckIn } = await supabase
          .from('check_ins')
          .select('id')
          .eq('rsvp_id', rsvp.id)
          .eq('event_id', eventId)
          .maybeSingle();

        if (!existingCheckIn) {
          await supabase.from('check_ins').insert({
            rsvp_id: rsvp.id,
            event_id: eventId,
            checked_in_by: profile?.id || null
          });
        }
      }

      setMessage({
        type: 'success',
        text: `Check-in successful for ${rsvp.guest_name}!`
      });
      setQrCode('');

      setTimeout(() => {
        setMessage(null);
        setGuestInfo(null);
      }, 5000);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Check-in failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Guest Check-In</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3 mb-6">
          <QrCode className="w-8 h-8 text-blue-600" />
          <h2 className="text-xl font-semibold">Scan QR Code</h2>
        </div>

        <form onSubmit={handleCheckIn} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter QR Code
            </label>
            <input
              type="text"
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              placeholder="GBVF-XXXX-XXXX"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-mono"
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={loading || !qrCode}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Checking In...' : 'Check In Guest'}
          </button>
        </form>

        {message && (
          <div className={`mt-6 p-4 rounded-lg border ${
            message.type === 'success'
              ? 'bg-green-50 border-green-200'
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-start space-x-3">
              {message.type === 'success' ? (
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                {message.text}
              </p>
            </div>
          </div>
        )}

        {guestInfo && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Guest Information</h3>
            <div className="space-y-1 text-sm text-blue-800">
              <p><span className="font-medium">Name:</span> {guestInfo.guest_name}</p>
              <p><span className="font-medium">Email:</span> {guestInfo.guest_email}</p>
              {guestInfo.organization && (
                <p><span className="font-medium">Organization:</span> {guestInfo.organization}</p>
              )}
              {guestInfo.attending_gala && (
                <p><span className="font-medium">Gala Dinner:</span> {guestInfo.gala_tier?.toUpperCase()} Tier</p>
              )}
              {guestInfo.attending_march && (
                <p><span className="font-medium">March:</span> Registered</p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Check-In Instructions</h3>
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
          <li>Ask the guest to present their QR code (email or printed)</li>
          <li>Enter or scan the QR code in the field above</li>
          <li>Click "Check In Guest" to complete the process</li>
          <li>Verify the guest information matches their ID</li>
          <li>Direct the guest to the appropriate venue</li>
        </ol>
      </div>
    </div>
  );
}

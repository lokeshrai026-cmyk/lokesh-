import { useState } from 'react';

interface ProfileData {
  name: string;
  email: string;
  address: string;
  pincode: string;
  phone: string;
}

interface ProfileFormProps {
  initialProfile: ProfileData;
  onSave: (updated: ProfileData) => void;
}

export default function ProfileForm({ initialProfile, onSave }: ProfileFormProps) {
  const [formData, setFormData] = useState<ProfileData>({ ...initialProfile });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return setError('Name is required');
    if (!formData.email.trim() || !formData.email.includes('@')) return setError('Valid email is required');
    if (!formData.address.trim()) return setError('Shipping address is required');
    if (!formData.pincode.trim() || formData.pincode.length < 6) return setError('Valid 6-digit PIN code is required');
    if (!formData.phone.trim()) return setError('Contact phone is required');

    setError('');
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left" id="profile-identity-form">
      {error && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-mono" id="profile-form-error">
          ▲ ERROR: {error}
        </div>
      )}

      <div>
        <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1">
          Full Registered Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-[#161726] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all font-sans"
          placeholder="e.g. Gurudev Singh"
          id="profile-input-name"
        />
      </div>

      <div>
        <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1">
          Secure Email Address
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-[#161726] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all font-sans"
          placeholder="identity@gmail.com"
          id="profile-input-email"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1">
            Indian PIN Code
          </label>
          <input
            type="text"
            maxLength={6}
            value={formData.pincode}
            onChange={e => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
            className="w-full bg-[#161726] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all font-mono"
            placeholder="e.g. 110001"
            id="profile-input-pincode"
          />
        </div>

        <div>
          <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1">
            Indian Phone Number
          </label>
          <input
            type="text"
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-[#161726] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all font-mono"
            placeholder="e.g. +91 98765 43210"
            id="profile-input-phone"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1">
          Complete Delivery Address (Doorstep)
        </label>
        <textarea
          value={formData.address}
          onChange={e => setFormData({ ...formData, address: e.target.value })}
          rows={3}
          className="w-full bg-[#161726] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all font-sans"
          placeholder="Building name, Floor, Street, Landmark, District, State"
          id="profile-input-address"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest py-3 px-4 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 active:scale-[0.98]"
          id="profile-save-button"
        >
          SAVE DELIVERY PROFILE PERMANENTLY
        </button>
      </div>
    </form>
  );
}

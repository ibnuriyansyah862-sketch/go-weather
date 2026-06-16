import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, Check, X, MapPin } from 'lucide-react';
import { getLocations, createLocation, updateLocation, deleteLocation } from '../api/locations';
import type { Location } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';

interface LocationForm {
  name: string;
  province: string;
  city: string;
  latitude: string;
  longitude: string;
}

const emptyForm: LocationForm = {
  name: '',
  province: '',
  city: '',
  latitude: '',
  longitude: '',
};

export default function AdminPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<LocationForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () =>
    getLocations()
      .then(setLocations)
      .catch(console.error)
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const handleEdit = (loc: Location) => {
    setEditId(loc.id);
    setForm({
      name: loc.name,
      province: loc.province,
      city: loc.city,
      latitude: String(loc.latitude),
      longitude: String(loc.longitude),
    });
    setShowForm(true);
    setError('');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this location?')) return;
    try {
      await deleteLocation(id);
      setLocations((prev) => prev.filter((l) => l.id !== id));
    } catch {
      setError('Failed to delete location');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      };
      if (editId) {
        await updateLocation(editId, payload);
      } else {
        await createLocation(payload);
      }
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      await load();
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Failed to save location';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);
    setForm(emptyForm);
    setError('');
  };

  if (loading) return <LoadingSpinner className="h-64" />;

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Admin Panel</h2>
          <p className="text-slate-400 text-sm">Manage monitoring locations</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setError(''); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
        >
          <Plus size={15} />
          Add Location
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-5 mb-6">
          <h3 className="text-white font-semibold mb-4">
            {editId ? 'Edit Location' : 'Add New Location'}
          </h3>
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { field: 'name', label: 'Location Name', placeholder: 'e.g. Jakarta' },
                { field: 'province', label: 'Province', placeholder: 'e.g. DKI Jakarta' },
                { field: 'city', label: 'City', placeholder: 'e.g. Jakarta' },
                { field: 'latitude', label: 'Latitude', placeholder: 'e.g. -6.2088' },
                { field: 'longitude', label: 'Longitude', placeholder: 'e.g. 106.8456' },
              ].map(({ field, label, placeholder }) => (
                <div key={field}>
                  <label className="block text-slate-400 text-xs mb-1">{label}</label>
                  <input
                    type="text"
                    value={form[field as keyof LocationForm]}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
                    placeholder={placeholder}
                    required
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <Check size={15} />
                {saving ? 'Saving...' : (editId ? 'Update' : 'Create')}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <X size={15} />
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Locations Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700">
        <div className="px-4 py-3 border-b border-slate-700 flex items-center gap-2">
          <MapPin size={15} className="text-slate-400" />
          <span className="text-white text-sm font-semibold">Monitoring Locations ({locations.length})</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium hidden sm:table-cell">Province</th>
                <th className="px-4 py-3 text-left font-medium hidden md:table-cell">City</th>
                <th className="px-4 py-3 text-left font-medium hidden lg:table-cell">Coordinates</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((loc) => (
                <tr key={loc.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                  <td className="px-4 py-3 text-slate-200 font-medium">{loc.name}</td>
                  <td className="px-4 py-3 text-slate-300 hidden sm:table-cell">{loc.province}</td>
                  <td className="px-4 py-3 text-slate-300 hidden md:table-cell">{loc.city}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs font-mono hidden lg:table-cell">
                    {Number(loc.latitude).toFixed(4)}, {Number(loc.longitude).toFixed(4)}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      loc.is_active ? 'bg-green-500/20 text-green-400' : 'bg-slate-600 text-slate-400'
                    }`}>
                      {loc.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(loc)}
                        className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-slate-700 rounded transition-colors"
                        aria-label="Edit"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(loc.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

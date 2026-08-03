import { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2 } from 'lucide-react';
import { format, parseISO, isValid } from 'date-fns';

export default function VehicleDetailsPanel({ vehicle, onClose, onSave, onDelete }) {
  const [formData, setFormData] = useState({ ...vehicle });

  useEffect(() => {
    setFormData({ ...vehicle });
  }, [vehicle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    // Store dates as ISO strings
    const dateObj = new Date(value);
    setFormData((prev) => ({ 
      ...prev, 
      [name]: isValid(dateObj) ? dateObj.toISOString() : '' 
    }));
  };

  const handleAddRepair = () => {
    setFormData((prev) => ({
      ...prev,
      repairs: [
        { id: Date.now().toString(), date: new Date().toISOString(), description: '', cost: '' },
        ...(prev.repairs || [])
      ]
    }));
  };

  const handleRepairChange = (id, field, value) => {
    setFormData((prev) => ({
      ...prev,
      repairs: prev.repairs.map((r) => r.id === id ? { ...r, [field]: value } : r)
    }));
  };

  const handleRemoveRepair = (id) => {
    setFormData((prev) => ({
      ...prev,
      repairs: prev.repairs.filter((r) => r.id !== id)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  // Helper to format ISO to YYYY-MM-DD for date inputs
  const toInputDate = (isoString) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    return isValid(d) ? format(d, 'yyyy-MM-dd') : '';
  };

  // Handle photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setFormData(prev => ({ ...prev, photo: null }));
  };

  return (
    <div className="w-full md:w-[450px] flex-shrink-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl flex flex-col h-[calc(100vh-180px)] overflow-hidden shadow-xl md:ml-6">
      <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100">
          {vehicle.id ? 'Edit Vehicle' : 'Add New Vehicle'}
        </h2>
        <button onClick={onClose} className="p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <X size={20} />
        </button>
      </div>

      <div className="p-5 overflow-y-auto flex-1">
        <form id="vehicle-form" onSubmit={handleSubmit} className="space-y-4">
          
          {/* Photo Section */}
          <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center">
            {formData.photo ? (
              <div className="relative w-full h-48 mb-3 group">
                <img src={formData.photo} alt="Vehicle" className="w-full h-full object-cover rounded-md border border-zinc-300 dark:border-zinc-700" />
                <button type="button" onClick={removePhoto} className="absolute top-2 right-2 p-1.5 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-rose-600">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="w-full h-32 mb-3 bg-zinc-200 dark:bg-zinc-700 rounded-md flex flex-col items-center justify-center border-2 border-dashed border-zinc-300 dark:border-zinc-600">
                <span className="text-zinc-500 dark:text-zinc-400 text-sm mb-2">No photo available</span>
              </div>
            )}
            <div className="w-full text-center">
              <label className="cursor-pointer bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium py-1.5 px-3 rounded shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">
                {formData.photo ? 'Change Photo' : 'Upload Photo'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Registration</label>
              <input 
                type="text" 
                name="registration"
                value={formData.registration || ''}
                onChange={handleChange}
                required
                className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                placeholder="e.g. AB12 CDE"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Make & Model</label>
              <input 
                type="text" 
                name="makeModel"
                value={formData.makeModel || ''}
                onChange={handleChange}
                required
                className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                placeholder="e.g. Ford Transit"
              />
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg space-y-4 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700 pb-2">Critical Dates</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">PMI Date</label>
                <input 
                  type="date" 
                  name="pmiDate"
                  value={toInputDate(formData.pmiDate)}
                  onChange={handleDateChange}
                  className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">MOT Date</label>
                <input 
                  type="date" 
                  name="motDate"
                  value={toInputDate(formData.motDate)}
                  onChange={handleDateChange}
                  className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">TAX Date</label>
                <input 
                  type="date" 
                  name="taxDate"
                  value={toInputDate(formData.taxDate)}
                  onChange={handleDateChange}
                  className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Insurance Renewal</label>
                <input 
                  type="date" 
                  name="insuranceDate"
                  value={toInputDate(formData.insuranceDate)}
                  onChange={handleDateChange}
                  className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-zinc-100"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Repair History</h3>
              <button 
                type="button" 
                onClick={handleAddRepair}
                className="text-xs flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium"
              >
                <Plus size={14} className="mr-1" /> Add Repair
              </button>
            </div>
            
            <div className="space-y-3">
              {(formData.repairs || []).map((repair) => (
                <div key={repair.id} className="bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <div className="flex gap-2 mb-2">
                    <input 
                      type="date" 
                      value={toInputDate(repair.date)}
                      onChange={(e) => handleRepairChange(repair.id, 'date', new Date(e.target.value).toISOString())}
                      className="w-1/2 bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded text-xs px-2 py-1.5 focus:ring-1 focus:ring-blue-500 dark:text-zinc-100"
                    />
                    <input 
                      type="number" 
                      placeholder="Cost (£)"
                      value={repair.cost || ''}
                      onChange={(e) => handleRepairChange(repair.id, 'cost', e.target.value)}
                      className="w-1/2 bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded text-xs px-2 py-1.5 focus:ring-1 focus:ring-blue-500 dark:text-zinc-100"
                    />
                    <button type="button" onClick={() => handleRemoveRepair(repair.id)} className="text-rose-500 hover:text-rose-600 p-1.5">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Description of repair..."
                    value={repair.description || ''}
                    onChange={(e) => handleRepairChange(repair.id, 'description', e.target.value)}
                    className="w-full bg-white dark:bg-[#09090b] border border-zinc-300 dark:border-zinc-700 rounded text-xs px-2 py-1.5 focus:ring-1 focus:ring-blue-500 dark:text-zinc-100"
                  />
                </div>
              ))}
              {(!formData.repairs || formData.repairs.length === 0) && (
                <p className="text-xs text-zinc-500 italic">No repairs logged yet.</p>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-between">
        {vehicle.id && (
           <button 
             type="button"
             onClick={() => onDelete(vehicle.id)}
             className="px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors border border-transparent shadow-none"
           >
             Delete Vehicle
           </button>
        )}
        <div className="flex gap-2 ml-auto">
          <button 
            type="button" 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 rounded-lg shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            form="vehicle-form"
            className="px-4 py-2 flex items-center text-sm font-medium bg-emerald-600 text-white rounded-lg shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Save size={16} className="mr-2" /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

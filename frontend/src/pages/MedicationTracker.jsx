import { useState, useEffect } from 'react';
import { medicationAPI } from '../services/api';
import { Plus, Edit, Trash2, Clock, Pill } from 'lucide-react';

const MedicationTracker = ({ user }) => {
  const [medications, setMedications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMed, setEditingMed] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    reminderTime: '',
    instructions: '',
    startDate: '',
    endDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchMedications();
    }
  }, [user]);

  const fetchMedications = async () => {
    try {
      const response = await medicationAPI.getUserMedications(user.userId);
      setMedications(response.data);
    } catch (err) {
      setError('Failed to fetch medications');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (editingMed) {
        await medicationAPI.updateMedication(editingMed.id, formData);
      } else {
        await medicationAPI.addMedication(formData, user.userId);
      }
      
      await fetchMedications();
      resetForm();
    } catch (err) {
      setError('Failed to save medication');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (medication) => {
    setEditingMed(medication);
    setFormData({
      name: medication.name,
      dosage: medication.dosage,
      frequency: medication.frequency,
      reminderTime: medication.reminderTime || '',
      instructions: medication.instructions || '',
      startDate: medication.startDate ? medication.startDate.split('T')[0] : '',
      endDate: medication.endDate ? medication.endDate.split('T')[0] : ''
    });
    setShowForm(true);
  };

  const handleDelete = async (medicationId) => {
    if (window.confirm('Are you sure you want to delete this medication?')) {
      try {
        await medicationAPI.deleteMedication(medicationId);
        await fetchMedications();
      } catch (err) {
        setError('Failed to delete medication');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      dosage: '',
      frequency: '',
      reminderTime: '',
      instructions: '',
      startDate: '',
      endDate: ''
    });
    setEditingMed(null);
    setShowForm(false);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Login Required</h2>
          <p>Please log in to track your medications.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Medication Tracker</h1>
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            Add Medication
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingMed ? 'Edit Medication' : 'Add New Medication'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="name">Medication Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dosage">Dosage *</label>
                  <input
                    type="text"
                    id="dosage"
                    value={formData.dosage}
                    onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                    placeholder="e.g., 500mg, 1 tablet"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="frequency">Frequency *</label>
                  <select
                    id="frequency"
                    value={formData.frequency}
                    onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                    required
                  >
                    <option value="">Select frequency</option>
                    <option value="Once daily">Once daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Three times daily">Three times daily</option>
                    <option value="Four times daily">Four times daily</option>
                    <option value="As needed">As needed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="reminderTime">Reminder Time</label>
                  <input
                    type="time"
                    id="reminderTime"
                    value={formData.reminderTime}
                    onChange={(e) => setFormData({...formData, reminderTime: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="startDate">Start Date</label>
                  <input
                    type="date"
                    id="startDate"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="endDate">End Date</label>
                  <input
                    type="date"
                    id="endDate"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="instructions">Instructions</label>
                <textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                  placeholder="Special instructions, take with food, etc."
                  rows={3}
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? 'Saving...' : (editingMed ? 'Update' : 'Add')} Medication
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {medications.length === 0 ? (
            <div className="card text-center col-span-2">
              <Pill size={48} className="mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">No medications added yet</h3>
              <p className="text-gray-600">Start by adding your first medication.</p>
            </div>
          ) : (
            medications.map((medication) => (
              <div key={medication.id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{medication.name}</h3>
                    <p className="text-gray-600">{medication.dosage}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(medication)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(medication.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gray-500" />
                    <span>{medication.frequency}</span>
                  </div>
                  
                  {medication.reminderTime && (
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-blue-500" />
                      <span>Reminder: {medication.reminderTime}</span>
                    </div>
                  )}

                  {medication.instructions && (
                    <div className="mt-3 p-3 bg-gray-50 rounded">
                      <p className="text-sm text-gray-700">{medication.instructions}</p>
                    </div>
                  )}

                  {(medication.startDate || medication.endDate) && (
                    <div className="mt-3 text-sm text-gray-600">
                      {medication.startDate && (
                        <span>Start: {new Date(medication.startDate).toLocaleDateString()}</span>
                      )}
                      {medication.startDate && medication.endDate && <span> • </span>}
                      {medication.endDate && (
                        <span>End: {new Date(medication.endDate).toLocaleDateString()}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicationTracker;
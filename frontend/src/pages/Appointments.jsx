import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Plus, Stethoscope, Edit, MessageCircle, Pill, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Appointments = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showMedicationModal, setShowMedicationModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [prescription, setPrescription] = useState('');
  const [treatment, setTreatment] = useState('');
  const [medication, setMedication] = useState({
    name: '',
    dosage: '',
    frequency: '',
    instructions: '',
    startDate: '',
    endDate: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const fetchAppointments = async () => {
    try {
      const isDoctor = user.roles.some(role => role === 'DOCTOR' || role.name === 'DOCTOR');
      const endpoint = isDoctor 
        ? `/appointments/doctor/${user.userId}`
        : `/appointments/patient/${user.userId}`;
      
      const response = await fetch(`http://localhost:8080/api${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'bg-blue-100 text-blue-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isDoctor = user?.roles?.some(role => role === 'DOCTOR' || role.name === 'DOCTOR');

  const handleAddPrescription = (appointment) => {
    setSelectedAppointment(appointment);
    setPrescription(appointment.prescription || '');
    setTreatment(appointment.treatment || '');
    setShowPrescriptionModal(true);
  };

  const savePrescription = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/${selectedAppointment.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          prescription,
          treatment,
          status: 'COMPLETED'
        })
      });
      
      if (response.ok) {
        setShowPrescriptionModal(false);
        fetchAppointments();
      }
    } catch (error) {
      console.error('Error saving prescription:', error);
    }
  };

  const handlePrescribeMedication = (appointment) => {
    setSelectedAppointment(appointment);
    setMedication({
      name: '',
      dosage: '',
      frequency: '',
      instructions: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: ''
    });
    setShowMedicationModal(true);
  };

  const prescribeMedication = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/medications/prescribe/${selectedAppointment.patientId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...medication,
          startDate: medication.startDate + 'T00:00:00',
          endDate: medication.endDate ? medication.endDate + 'T23:59:59' : null
        })
      });
      
      if (response.ok) {
        setShowMedicationModal(false);
        alert('Medication prescribed successfully!');
      }
    } catch (error) {
      console.error('Error prescribing medication:', error);
    }
  };

  const handleReviewDoctor = (appointment, doctorId) => {
    setSelectedAppointment({ ...appointment, doctorId });
    setReview({ rating: 5, comment: '' });
    setShowReviewModal(true);
  };

  const submitReview = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/reviews/doctor/${selectedAppointment.doctorId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...review,
          appointmentId: selectedAppointment.id
        })
      });
      
      if (response.ok) {
        setShowReviewModal(false);
        alert('Review submitted successfully!');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isDoctor ? 'Patient Appointments' : 'My Appointments'}
            </h1>
            <p className="text-gray-600 mt-2">
              {isDoctor ? 'Manage your patient consultations' : 'View and manage your scheduled appointments'}
            </p>
          </div>
          
          {!isDoctor && (
            <Link
              to="/book-appointment"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Book Appointment
            </Link>
          )}
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {isDoctor ? 'No appointments scheduled' : 'No appointments yet'}
            </h3>
            <p className="text-gray-600 mb-6">
              {isDoctor 
                ? 'Patients will be able to book appointments with you'
                : 'Book your first appointment with our doctors'
              }
            </p>
            {!isDoctor && (
              <Link
                to="/book-appointment"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200 inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Book Appointment
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {appointments.map((item) => {
              const appointment = item.appointment;
              const doctorName = item.doctorName;
              const patientName = item.patientName;
              
              return (
                <div key={appointment.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        {isDoctor ? (
                          <User className="w-6 h-6 text-blue-600" />
                        ) : (
                          <Stethoscope className="w-6 h-6 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {isDoctor ? patientName : `Dr. ${doctorName}`}
                        </h3>
                        {!isDoctor && item.doctorSpecialization && (
                          <p className="text-sm text-gray-600">{item.doctorSpecialization}</p>
                        )}
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(appointment.appointmentDateTime).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(appointment.appointmentDateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-700 mb-1">Reason:</p>
                      <p className="text-sm text-gray-600">{appointment.reason}</p>
                    </div>

                    {appointment.prescription && (
                      <div className="bg-green-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-green-700 mb-1">Prescription:</p>
                        <p className="text-sm text-green-600">{appointment.prescription}</p>
                      </div>
                    )}

                    {appointment.treatment && (
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-blue-700 mb-1">Treatment:</p>
                        <p className="text-sm text-blue-600">{appointment.treatment}</p>
                      </div>
                    )}
                  </div>

                  {isDoctor && appointment.status === 'SCHEDULED' && (
                    <div className="mt-4 space-y-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddPrescription(appointment)}
                          className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          Add Prescription
                        </button>
                        <button 
                          onClick={() => navigate(`/chat/${appointment.id}`)}
                          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Chat
                        </button>
                      </div>
                      <button
                        onClick={() => handlePrescribeMedication(appointment)}
                        className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200 flex items-center justify-center gap-2"
                      >
                        <Pill className="w-4 h-4" />
                        Prescribe Medication
                      </button>
                    </div>
                  )}

                  {!isDoctor && appointment.status === 'SCHEDULED' && (
                    <div className="mt-4">
                      <button 
                        onClick={() => navigate(`/chat/${appointment.id}`)}
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat with Doctor
                      </button>
                    </div>
                  )}

                  {!isDoctor && appointment.status === 'COMPLETED' && (
                    <div className="mt-4">
                      <button 
                        onClick={() => handleReviewDoctor(appointment, item.doctorId)}
                        className="w-full bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition duration-200 flex items-center justify-center gap-2"
                      >
                        <Star className="w-4 h-4" />
                        Rate Doctor
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Prescription Modal */}
        {showPrescriptionModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Add Prescription & Treatment</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prescription</label>
                  <textarea
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    placeholder="Enter medication details, dosage, frequency..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Treatment Plan</label>
                  <textarea
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    placeholder="Enter treatment recommendations, follow-up instructions..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowPrescriptionModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={savePrescription}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Rate Your Doctor</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setReview({...review, rating: star})}
                        className={`p-1 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment (Optional)</label>
                  <textarea
                    value={review.comment}
                    onChange={(e) => setReview({...review, comment: e.target.value})}
                    placeholder="Share your experience..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={submitReview}
                  className="flex-1 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-200"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Medication Prescription Modal */}
        {showMedicationModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Prescribe Medication</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Medication Name</label>
                  <input
                    type="text"
                    value={medication.name}
                    onChange={(e) => setMedication({...medication, name: e.target.value})}
                    placeholder="e.g., Amoxicillin"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Dosage</label>
                    <input
                      type="text"
                      value={medication.dosage}
                      onChange={(e) => setMedication({...medication, dosage: e.target.value})}
                      placeholder="e.g., 500mg"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                    <input
                      type="text"
                      value={medication.frequency}
                      onChange={(e) => setMedication({...medication, frequency: e.target.value})}
                      placeholder="e.g., 3 times daily"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
                  <textarea
                    value={medication.instructions}
                    onChange={(e) => setMedication({...medication, instructions: e.target.value})}
                    placeholder="Take with food, avoid alcohol, etc."
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      value={medication.startDate}
                      onChange={(e) => setMedication({...medication, startDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={medication.endDate}
                      onChange={(e) => setMedication({...medication, endDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowMedicationModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={prescribeMedication}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition duration-200"
                >
                  Prescribe
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
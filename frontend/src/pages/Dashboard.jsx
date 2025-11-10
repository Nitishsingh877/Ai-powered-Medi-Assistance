import { useState, useEffect } from 'react';
import { symptomAPI, medicationAPI, testAPI } from '../services/api';
import { Activity, Pill, Calendar, TrendingUp } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [symptomHistory, setSymptomHistory] = useState([]);
  const [medications, setMedications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // Test authentication first
      const authTest = await testAPI.testAuth();
      console.log('Auth test result:', authTest.data);
      
      if (!authTest.data.authenticated) {
        console.error('User not authenticated');
        return;
      }
      
      const [symptomsResponse, medicationsResponse] = await Promise.all([
        symptomAPI.getHistory(user.userId),
        medicationAPI.getUserMedications(user.userId)
      ]);
      
      setSymptomHistory(symptomsResponse.data);
      setMedications(medicationsResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRecentSymptomChecks = () => {
    return symptomHistory.slice(0, 5);
  };

  const getUpcomingMedications = () => {
    const now = new Date();
    const today = now.toDateString();
    
    return medications.filter(med => {
      if (!med.reminderTime) return false;
      
      const [hours, minutes] = med.reminderTime.split(':');
      const reminderTime = new Date();
      reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      return reminderTime.toDateString() === today && reminderTime > now;
    }).slice(0, 3);
  };

  const getSeverityStats = () => {
    const stats = { LOW: 0, MODERATE: 0, HIGH: 0, EMERGENCY: 0 };
    symptomHistory.forEach(check => {
      if (check.severity) {
        stats[check.severity]++;
      }
    });
    return stats;
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Login Required</h2>
          <p>Please log in to view your dashboard.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          <p className="mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const severityStats = getSeverityStats();
  const recentChecks = getRecentSymptomChecks();
  const upcomingMeds = getUpcomingMedications();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">
          Welcome back, {user.name}!
        </h1>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <Activity size={48} className="mx-auto mb-4 text-blue-600" />
            <h3 className="text-2xl font-bold">{symptomHistory.length}</h3>
            <p className="text-gray-600">Symptom Checks</p>
          </div>
          
          <div className="card text-center">
            <Pill size={48} className="mx-auto mb-4 text-green-600" />
            <h3 className="text-2xl font-bold">{medications.length}</h3>
            <p className="text-gray-600">Active Medications</p>
          </div>
          
          <div className="card text-center">
            <Calendar size={48} className="mx-auto mb-4 text-purple-600" />
            <h3 className="text-2xl font-bold">{upcomingMeds.length}</h3>
            <p className="text-gray-600">Upcoming Reminders</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Symptom Checks */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp size={24} />
              Recent Symptom Checks
            </h2>
            
            {recentChecks.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No symptom checks yet. Start by using the symptom checker.
              </p>
            ) : (
              <div className="space-y-4">
                {recentChecks.map((check) => (
                  <div key={check.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{check.symptoms.substring(0, 100)}...</p>
                        <p className="text-sm text-gray-600">
                          {new Date(check.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        check.severity === 'LOW' ? 'bg-green-100 text-green-800' :
                        check.severity === 'MODERATE' ? 'bg-yellow-100 text-yellow-800' :
                        check.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {check.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Medication Reminders */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Pill size={24} />
              Today's Medications
            </h2>
            
            {upcomingMeds.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No upcoming medication reminders for today.
              </p>
            ) : (
              <div className="space-y-4">
                {upcomingMeds.map((med) => (
                  <div key={med.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-gray-600">{med.dosage}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-blue-600">{med.reminderTime}</p>
                      <p className="text-sm text-gray-600">{med.frequency}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Severity Distribution */}
        {symptomHistory.length > 0 && (
          <div className="card mt-8">
            <h2 className="text-2xl font-bold mb-6">Symptom Severity Distribution</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(severityStats).map(([severity, count]) => (
                <div key={severity} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span className="font-medium">{severity}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    severity === 'LOW' ? 'bg-green-100 text-green-800' :
                    severity === 'MODERATE' ? 'bg-yellow-100 text-yellow-800' :
                    severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
import { useState, useEffect } from 'react';
import { Users, Activity, Calendar, TrendingUp, Stethoscope, FileText } from 'lucide-react';

const DoctorDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayConsultations: 0,
    pendingReports: 0,
    emergencyCases: 0
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, Dr. {user.name}
          </h1>
          <p className="text-gray-600 mt-2">
            {user.specialization && `${user.specialization} Specialist`}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Patients</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalPatients}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Consultations</p>
                <p className="text-3xl font-bold text-gray-900">{stats.todayConsultations}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Reports</p>
                <p className="text-3xl font-bold text-gray-900">{stats.pendingReports}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Emergency Cases</p>
                <p className="text-3xl font-bold text-gray-900">{stats.emergencyCases}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Patient Activities */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recent Patient Activities
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-sm text-gray-600">Symptom check - Chest pain</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                  HIGH
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Sarah Smith</p>
                  <p className="text-sm text-gray-600">Medication reminder - Insulin</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  NORMAL
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Mike Johnson</p>
                  <p className="text-sm text-gray-600">Chat consultation - Follow-up</p>
                  <p className="text-xs text-gray-500">6 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  FOLLOW-UP
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
                <Users className="w-8 h-8 text-blue-600 mb-2" />
                <p className="font-medium text-gray-900">View Patients</p>
                <p className="text-sm text-gray-600">Manage patient records</p>
              </button>

              <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
                <Calendar className="w-8 h-8 text-green-600 mb-2" />
                <p className="font-medium text-gray-900">Schedule</p>
                <p className="text-sm text-gray-600">View appointments</p>
              </button>

              <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left">
                <FileText className="w-8 h-8 text-purple-600 mb-2" />
                <p className="font-medium text-gray-900">Reports</p>
                <p className="text-sm text-gray-600">Generate reports</p>
              </button>

              <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors text-left">
                <Activity className="w-8 h-8 text-orange-600 mb-2" />
                <p className="font-medium text-gray-900">Analytics</p>
                <p className="text-sm text-gray-600">View insights</p>
              </button>
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Today's Schedule
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Patient Consultation</p>
                  <p className="text-sm text-gray-600">Room 101 - General Checkup</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-900">09:00 AM</span>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Surgery Consultation</p>
                  <p className="text-sm text-gray-600">Room 205 - Pre-op discussion</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-900">11:30 AM</span>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Team Meeting</p>
                  <p className="text-sm text-gray-600">Conference Room - Weekly review</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-900">02:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
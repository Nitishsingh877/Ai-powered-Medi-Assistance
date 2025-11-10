import { useState } from 'react';
import { symptomAPI } from '../services/api';
import { AlertCircle, CheckCircle, Clock, AlertTriangle, Stethoscope, User, Calendar } from 'lucide-react';

const SymptomChecker = ({ user }) => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      setError('Please describe your symptoms');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await symptomAPI.checkSymptoms({
        symptoms,
        age: age ? parseInt(age) : null,
        gender,
        medicalHistory
      });
      
      setResult(response.data);
    } catch (err) {
      setError('Failed to analyze symptoms. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'LOW': return <CheckCircle className="text-green-500" size={24} />;
      case 'MODERATE': return <Clock className="text-yellow-500" size={24} />;
      case 'HIGH': return <AlertTriangle className="text-orange-500" size={24} />;
      case 'EMERGENCY': return <AlertCircle className="text-red-500" size={24} />;
      default: return <Clock className="text-gray-500" size={24} />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'LOW': return 'border-green-500 bg-green-50 text-green-800';
      case 'MODERATE': return 'border-yellow-500 bg-yellow-50 text-yellow-800';
      case 'HIGH': return 'border-orange-500 bg-orange-50 text-orange-800';
      case 'EMERGENCY': return 'border-red-500 bg-red-50 text-red-800';
      default: return 'border-gray-500 bg-gray-50 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Stethoscope className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Symptom Checker</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Describe your symptoms and get AI-powered analysis with recommendations. 
            This tool is for informational purposes only and should not replace professional medical advice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              Tell us about your symptoms
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your symptoms *
                </label>
                <textarea
                  id="symptoms"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Please describe what you're experiencing in detail... (e.g., I have a severe headache that started this morning, along with nausea and sensitivity to light)"
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">Be as specific as possible for better analysis</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Your age"
                    min="1"
                    max="120"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="medicalHistory" className="block text-sm font-medium text-gray-700 mb-2">
                  Medical History (Optional)
                </label>
                <textarea
                  id="medicalHistory"
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Any relevant medical history, current medications, allergies, or chronic conditions..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-medium"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Analyzing symptoms...
                  </div>
                ) : (
                  'Analyze Symptoms'
                )}
              </button>
            </form>
          </div>

          {/* Results */}
          {result ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-green-600" />
                Analysis Results
              </h2>
              
              {/* Severity Badge */}
              <div className={`border-2 rounded-lg p-4 mb-6 ${getSeverityColor(result.severity)}`}>
                <div className="flex items-center gap-3 mb-2">
                  {getSeverityIcon(result.severity)}
                  <span className="font-semibold text-lg">
                    Severity Level: {result.severity}
                  </span>
                </div>
                {result.urgencyLevel && (
                  <p className="text-sm font-medium">{result.urgencyLevel}</p>
                )}
              </div>

              {/* AI Analysis */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Analysis</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{result.analysis}</p>
                </div>
              </div>

              {/* Possible Conditions */}
              {result.possibleConditions && result.possibleConditions.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Possible Conditions</h3>
                  <div className="space-y-2">
                    {result.possibleConditions.map((condition, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{condition.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendations</h3>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{result.recommendations}</p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800 mb-1">Important Disclaimer</p>
                    <p className="text-sm text-yellow-700">
                      This analysis is for informational purposes only and should not replace professional medical advice. 
                      Please consult with a healthcare professional for proper diagnosis and treatment, especially for emergency situations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready for Analysis</h3>
                <p className="text-gray-600">
                  Fill out the form on the left to get your AI-powered symptom analysis
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">How it works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Describe Symptoms</h4>
                <p className="text-sm text-gray-600">Provide detailed information about what you're experiencing</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">AI Analysis</h4>
                <p className="text-sm text-gray-600">Our AI analyzes your symptoms using medical knowledge</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Get Insights</h4>
                <p className="text-sm text-gray-600">Receive analysis, possible conditions, and recommendations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
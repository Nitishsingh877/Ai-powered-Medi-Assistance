import { Link } from 'react-router-dom';
import { Heart, Stethoscope, MessageCircle, Calendar, Star, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Heart className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-red-600">Mafia Medico</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your comprehensive healthcare companion powered by AI. Get instant symptom analysis, 
              connect with qualified doctors, and manage your health journey all in one place.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/register"
                className="bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition duration-200"
              >
                Get Started
              </Link>
              <Link
                to="/about"
                className="bg-white text-red-600 px-8 py-3 rounded-lg text-lg font-semibold border border-red-600 hover:bg-red-50 transition duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Mafia Medico?</h2>
            <p className="text-xl text-gray-600">Advanced healthcare technology at your fingertips</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-red-50 border border-red-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Symptom Checker</h3>
              <p className="text-gray-600">
                Get instant analysis of your symptoms using advanced AI technology powered by Google Gemini.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-green-50 border border-green-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Easy Appointments</h3>
              <p className="text-gray-600">
                Book appointments with qualified doctors and specialists with just a few clicks.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-purple-50 border border-purple-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-time Chat</h3>
              <p className="text-gray-600">
                Communicate with your doctors in real-time during appointments for better care.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-yellow-50 border border-yellow-100">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Doctor Reviews</h3>
              <p className="text-gray-600">
                Read reviews and ratings from other patients to choose the best healthcare providers.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-red-50 border border-red-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Medication Tracking</h3>
              <p className="text-gray-600">
                Keep track of your prescribed medications and get reminders for better adherence.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-indigo-50 border border-indigo-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure & Private</h3>
              <p className="text-gray-600">
                Your health data is protected with enterprise-grade security and privacy measures.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-red-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Take Control of Your Health?</h2>
          <p className="text-xl text-red-100 mb-8">
            Join thousands of users who trust Mafia Medico for their healthcare needs.
          </p>
          <Link
            to="/register"
            className="bg-white text-red-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-200"
          >
            Start Your Health Journey
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
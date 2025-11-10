import { Heart, Users, Award, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <Heart className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">About MAfia Medico</h1>
          <p className="text-xl text-red-100">
            Revolutionizing healthcare through AI-powered technology and compassionate care
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To make quality healthcare accessible, affordable, and convenient for everyone through 
              innovative AI technology and seamless digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">
                Making healthcare services available to everyone, regardless of location or circumstances.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-600">
                Ensuring the highest standards of medical care through qualified professionals and AI assistance.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600">
                Building a supportive healthcare community that connects patients and healthcare providers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
          </div>
          
          <div className="prose prose-lg mx-auto text-gray-600">
            <p className="text-xl leading-relaxed mb-6">
              Mafia Medico was born from a simple yet powerful vision: to bridge the gap between 
              patients and quality healthcare using cutting-edge technology.
            </p>
            
            <p className="leading-relaxed mb-6">
              Our journey began when we recognized the challenges people face in accessing timely 
              medical advice and connecting with the right healthcare professionals. Long waiting times, 
              geographical barriers, and the complexity of healthcare systems often prevent people 
              from getting the care they need when they need it most.
            </p>
            
            <p className="leading-relaxed mb-6">
              By leveraging Google's advanced Gemini AI technology, we've created an intelligent 
              platform that can provide instant symptom analysis, connect patients with qualified 
              doctors, and facilitate seamless communication throughout the healthcare journey.
            </p>
            
            <p className="leading-relaxed">
              Today, MAfia Medico serves as a comprehensive healthcare companion, empowering users 
              to take control of their health while ensuring they have access to professional 
              medical guidance whenever they need it.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-xl text-gray-600">Comprehensive healthcare solutions in one platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI-Powered Symptom Analysis</h3>
              <p className="text-gray-600 mb-4">
                Get instant, intelligent analysis of your symptoms using Google's Gemini 2.0 Flash model, 
                providing you with preliminary insights and recommendations.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Severity assessment and risk evaluation</li>
                <li>• Possible condition identification</li>
                <li>• Personalized health recommendations</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Doctor Consultations</h3>
              <p className="text-gray-600 mb-4">
                Connect with qualified healthcare professionals for personalized medical advice 
                and treatment plans tailored to your specific needs.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Easy appointment booking system</li>
                <li>• Real-time chat during consultations</li>
                <li>• Prescription and treatment management</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Medication Management</h3>
              <p className="text-gray-600 mb-4">
                Keep track of your prescribed medications, dosages, and schedules to ensure 
                proper adherence to your treatment plan.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Digital prescription management</li>
                <li>• Medication reminders and tracking</li>
                <li>• Doctor-prescribed medication history</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Health Dashboard</h3>
              <p className="text-gray-600 mb-4">
                Monitor your health journey with comprehensive dashboards that track your 
                appointments, medications, and health trends over time.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Appointment history and upcoming visits</li>
                <li>• Health metrics and progress tracking</li>
                <li>• Personalized health insights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-red-100 mb-8">
            Have questions about MAfia Medico? We're here to help you on your healthcare journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-lg font-semibold mb-2">Email Support</h3>
              <p className="text-red-100">support@mafiamedico.com</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Phone Support</h3>
              <p className="text-red-100">1-800-MAFIA-MED</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">24/7 Chat</h3>
              <p className="text-red-100">Available in your dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
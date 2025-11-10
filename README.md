# MediAssist - AI-Powered Healthcare Assistant

MediAssist is a comprehensive healthcare assistant application that provides AI-powered symptom checking, medication tracking, and conversational health support using Google's Gemini 2.0 Flash model.

## 🎯 Features

### Core Modules
- **AI Symptom Checker**: Analyze symptoms using Gemini AI with severity assessment and recommendations
- **Medication Tracker**: Track medications, dosages, and set reminders
- **AI Health Chat**: Conversational AI for health questions and guidance
- **Patient Dashboard**: Comprehensive view of health history and upcoming reminders

### Technology Stack
- **Backend**: Java Spring Boot 3.2.0
- **Frontend**: React 18 + Vite
- **AI Integration**: Google Gemini 2.0 Flash API
- **Database**: H2 (in-memory for demo)
- **API Communication**: RESTful APIs with Axios

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.6+
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Set your Gemini API key:
```bash
# Windows
set GEMINI_API_KEY=your-actual-gemini-api-key

# Linux/Mac
export GEMINI_API_KEY=your-actual-gemini-api-key
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📋 API Endpoints

### Symptom Checker
- `POST /api/symptoms/check` - Analyze symptoms
- `GET /api/symptoms/history/{userId}` - Get user symptom history
- `GET /api/symptoms/{id}` - Get specific symptom check

### Medication Management
- `POST /api/medications/user/{userId}` - Add medication
- `GET /api/medications/user/{userId}` - Get user medications
- `PUT /api/medications/{medicationId}` - Update medication
- `DELETE /api/medications/{medicationId}` - Delete medication

### AI Chat
- `POST /api/chat/message` - Send message to AI assistant

## 🔧 Configuration

### Backend Configuration (application.yml)
```yaml
gemini:
  api:
    key: ${GEMINI_API_KEY:your-gemini-api-key-here}
    model: gemini-2.0-flash-exp
```

### Frontend Configuration
The frontend is configured to connect to the backend at `http://localhost:8080/api`

## 🏥 Usage Guide

### 1. Symptom Checking
- Describe your symptoms in natural language
- Provide optional demographic information (age, gender)
- Include relevant medical history
- Receive AI-powered analysis with:
  - Severity assessment (LOW/MODERATE/HIGH/EMERGENCY)
  - Possible conditions
  - Recommendations for next steps

### 2. Medication Tracking
- Add medications with dosage and frequency
- Set reminder times
- Track start and end dates
- View all active medications in dashboard

### 3. AI Health Chat
- Ask health-related questions
- Get informational responses
- Receive empathetic, supportive guidance
- Access 24/7 health information

### 4. Dashboard Overview
- View symptom check history
- Monitor medication schedule
- Track health trends
- Get upcoming reminders

## ⚠️ Important Disclaimers

- **Medical Advice**: MediAssist is for informational purposes only and should not replace professional medical advice
- **Emergency Situations**: For medical emergencies, contact emergency services immediately
- **Data Privacy**: This demo uses in-memory database; implement proper data security for production use

## 🔒 Security Considerations

For production deployment:
- Implement proper user authentication and authorization
- Use secure database with encryption
- Add input validation and sanitization
- Implement rate limiting for API calls
- Secure API keys and sensitive configuration

## 🛠️ Development

### Project Structure
```
MediAssist/
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   └── com/mediassist/
│   │       ├── controller/  # REST controllers
│   │       ├── service/     # Business logic
│   │       ├── model/       # JPA entities
│   │       ├── repository/  # Data access
│   │       ├── dto/         # Data transfer objects
│   │       └── config/      # Configuration classes
│   └── pom.xml             # Maven dependencies
└── frontend/               # React application
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   └── services/       # API services
    └── package.json        # NPM dependencies
```

### Adding New Features
1. Backend: Create new entities, repositories, services, and controllers
2. Frontend: Add new pages, components, and API service methods
3. Update routing and navigation as needed

## 📝 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

This is a demo project. For production use, consider:
- Adding comprehensive testing
- Implementing proper error handling
- Adding logging and monitoring
- Implementing user authentication
- Adding data validation and security measures
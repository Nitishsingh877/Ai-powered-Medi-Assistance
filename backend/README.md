# MediAssist Backend

Spring Boot backend for the MediAssist healthcare assistant application.

## Features

- **Gemini AI Integration**: Symptom analysis using Google's Gemini 2.0 Flash model
- **RESTful APIs**: Comprehensive endpoints for symptom checking and medication management
- **JPA/Hibernate**: Entity management with H2 database
- **CORS Support**: Configured for frontend integration
- **Validation**: Input validation using Bean Validation

## Quick Start

1. Set your Gemini API key:
```bash
export GEMINI_API_KEY=your-actual-api-key
```

2. Run the application:
```bash
mvn spring-boot:run
```

3. Access H2 Console: http://localhost:8080/api/h2-console
   - JDBC URL: `jdbc:h2:mem:mediassist`
   - Username: `sa`
   - Password: `password`

## API Documentation

### Symptom Checker Endpoints

#### POST /api/symptoms/check
Analyze symptoms using Gemini AI.

**Request Body:**
```json
{
  "symptoms": "headache and fever",
  "age": 30,
  "gender": "male",
  "medicalHistory": "no known allergies"
}
```

**Response:**
```json
{
  "id": 1,
  "analysis": "Based on your symptoms...",
  "possibleConditions": ["Common cold", "Flu", "Tension headache"],
  "recommendations": "Rest and stay hydrated...",
  "severity": "MODERATE",
  "urgencyLevel": "Monitor symptoms for 24-48 hours"
}
```

### Medication Endpoints

#### POST /api/medications/user/{userId}
Add a new medication for a user.

**Request Body:**
```json
{
  "name": "Ibuprofen",
  "dosage": "200mg",
  "frequency": "Twice daily",
  "reminderTime": "08:00",
  "instructions": "Take with food"
}
```

## Configuration

Key configuration properties in `application.yml`:

```yaml
gemini:
  api:
    key: ${GEMINI_API_KEY}
    model: gemini-2.0-flash-exp

spring:
  datasource:
    url: jdbc:h2:mem:mediassist
    username: sa
    password: password
```

## Development

### Adding New Endpoints

1. Create entity in `model/` package
2. Create repository interface in `repository/` package
3. Implement business logic in `service/` package
4. Create REST controller in `controller/` package

### Testing

Run tests with:
```bash
mvn test
```

### Building

Build the application:
```bash
mvn clean package
```
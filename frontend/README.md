# MediAssist Frontend

React + Vite frontend for the MediAssist healthcare assistant application.

## Features

- **Modern React**: Built with React 18 and Vite for fast development
- **Responsive Design**: Mobile-friendly interface with CSS Grid and Flexbox
- **Real-time Chat**: AI-powered health chat interface
- **Interactive Forms**: Symptom checker and medication management forms
- **Dashboard**: Comprehensive health overview and analytics

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navbar.jsx      # Navigation component
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── SymptomChecker.jsx  # Symptom analysis
│   ├── MedicationTracker.jsx  # Medication management
│   ├── Chat.jsx        # AI chat interface
│   └── Dashboard.jsx   # User dashboard
├── services/           # API service layer
│   └── api.js         # Axios configuration and API calls
├── App.jsx            # Main application component
├── App.css            # Global styles
└── main.jsx           # Application entry point
```

## Key Components

### SymptomChecker
- Natural language symptom input
- Demographic information collection
- AI-powered analysis display
- Severity indicators with color coding

### MedicationTracker
- CRUD operations for medications
- Reminder time settings
- Medication scheduling
- Active medication filtering

### Chat
- Real-time messaging interface
- AI response handling
- Message history
- Typing indicators

### Dashboard
- Health statistics overview
- Recent symptom checks
- Upcoming medication reminders
- Severity distribution charts

## API Integration

The frontend communicates with the backend through the `api.js` service layer:

```javascript
// Example API call
import { symptomAPI } from './services/api';

const response = await symptomAPI.checkSymptoms({
  symptoms: "headache and fever",
  age: 30
});
```

## Styling

- **CSS Framework**: Custom CSS with modern features
- **Design System**: Consistent color palette and typography
- **Responsive**: Mobile-first design approach
- **Animations**: Smooth transitions and hover effects

## Development

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.jsx`
3. Update navigation in `Navbar.jsx`

### Adding API Calls

1. Add new API methods in `src/services/api.js`
2. Import and use in components
3. Handle loading states and errors

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
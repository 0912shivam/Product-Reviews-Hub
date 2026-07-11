# Frontend - WhatsApp Product Review Collector

React-based web application for collecting and displaying product reviews through an interactive chat interface.

## 🎨 Overview

The frontend provides a split-screen interface with:
- **Left Panel (33%)**: Interactive chat interface simulating WhatsApp conversations
- **Right Panel (67%)**: Live reviews table displaying all submitted reviews

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.2** - Build tool with Rolldown
- **Axios 1.7.9** - HTTP client for API communication
- **Pure CSS** - Custom styling with gradients and animations

## 📦 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx       # Chat bot UI component
│   │   ├── ChatInterface.css       # Chat styling with animations
│   │   ├── ReviewsTable.jsx        # Reviews table component
│   │   └── ReviewsTable.css        # Table styling with gradients
│   ├── api.js                      # API client functions
│   ├── App.jsx                     # Main app with split-screen layout
│   ├── App.css                     # App-level styling
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global CSS reset
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:8000`

### Installation

```bash
# Install dependencies
npm install

# Install Axios
npm install axios
```

### Configuration

Create a `.env` file:

```env
VITE_API_BASE=http://localhost:8000
```

### Running the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Features

### Chat Interface
- Interactive conversation with bot
- User messages (purple gradient, right-aligned)
- Bot messages (white, left-aligned)
- Typing indicator animation
- Auto-scroll to latest message
- Timestamps on all messages

### Reviews Table
- Real-time data fetching
- Auto-updates with new reviews
- Columns: User Name, Product, Review, Timestamp, Contact
- Loading and error states
- Empty state handling

## 🎨 Design

### Color Scheme
- **Primary**: Purple to violet gradient (`#667eea` to `#764ba2`)
- **Background**: White with subtle gradient
- **User Messages**: Purple gradient with white text
- **Bot Messages**: White with gray text

### Layout
- **Split Screen**: 33% chat + 67% reviews
- **Header**: Purple gradient with title
- **Glassmorphism**: Backdrop blur effects
- **Animations**: Smooth transitions

## 🔌 API Integration

### Webhook Endpoint (POST)
```javascript
POST http://localhost:8000/webhook/whatsapp
Content-Type: application/x-www-form-urlencoded

Body:
  From: whatsapp:+{unique_id}
  Body: {message_text}
```

### Reviews Endpoint (GET)
```javascript
GET http://localhost:8000/api/reviews

Response: JSON array of reviews
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend is running on port 8000
- Check `VITE_API_BASE` in `.env`

### API Connection Failed
```bash
# Test backend
curl http://localhost:8000/api/reviews
```

### Empty Reviews Table
- Check browser console for errors
- Verify backend has reviews in database

## 📚 Dependencies

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "axios": "^1.7.9"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^7.2.2"
  }
}
```

## 📱 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Deployment

```bash
# Build for production
npm run build

# Output: dist/ folder
```

Deploy to Vercel, Netlify, or any static hosting services.

---

**For complete setup instructions, see the main README.md in the project root.**

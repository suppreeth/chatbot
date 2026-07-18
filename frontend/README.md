# Frontend Integration Guide: AI Medical Chatbot Widget

This document explains how to extract the frontend Chatbot UI and functionality and integrate it into another React/Vite project.

## 1. Required Dependencies

Install the necessary dependencies in your target React project:

```bash
npm install axios lucide-react react-markdown
```

## 2. Core Directories to Copy

You must copy the entire `ChatWidget` component directory into your target project. 

Copy the folder `src/components/ChatWidget` entirely. This folder includes:
*   `ChatWidget.jsx` (The main container component)
*   `ChatWidget.css` (The styles for the widget)
*   `ChatMessage.jsx`, `ChatSidebar.jsx`, `ChatHistoryItem.jsx`
*   `MedicalReportUploader.jsx` & `ReportSummaryCard.jsx`
*   `BookingWizard.jsx` & `InteractiveOptions.jsx`
*   `TypingIndicator.jsx`

## 3. Integrating the Component

In your target project's layout or main App file, you can import and render the `ChatWidget` component. It's designed to be an overlay/floating widget or embedded depending on your layout.

```jsx
import React from 'react';
import ChatWidget from './components/ChatWidget/ChatWidget';

function App() {
  return (
    <div className="App">
      {/* Your other application content */}
      <main>
        <h1>Welcome to My App</h1>
      </main>

      {/* Render the Chat Widget */}
      <ChatWidget />
    </div>
  );
}

export default App;
```

## 4. API Configuration

The components inside `ChatWidget` (such as the uploader and the chat messenger) make API calls to the backend via `axios` or native `fetch`.

You may need to update the API base URLs inside the components or your frontend services. If you use Vite, setting up a proxy in `vite.config.js` is highly recommended to avoid CORS issues:

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Change to your backend URL
        changeOrigin: true,
      }
    }
  }
});
```

Alternatively, you can define an environment variable (e.g., `VITE_API_BASE_URL`) and update the Axios calls within `ChatWidget.jsx` and `MedicalReportUploader.jsx` to prefix the endpoints.

## 5. Styling

The widget uses custom CSS (`ChatWidget.css`). Since it's scoped mostly to its own classes, it shouldn't conflict heavily with your existing styles. However, ensure that you don't have global CSS resetting properties that the widget relies on (like `box-sizing: border-box`). 

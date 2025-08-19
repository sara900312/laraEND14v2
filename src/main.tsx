import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { notificationService } from './services/notificationService'

// Initialize notifications when the app starts
async function initializeNotifications() {
  try {
    // Only initialize if we're in a browser environment
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      await notificationService.registerServiceWorker();
      console.log('✅ Notification service initialized');
    }
  } catch (error) {
    console.warn('⚠️ Failed to initialize notifications:', error);
  }
}

// Initialize notifications after a short delay to avoid blocking initial render
setTimeout(initializeNotifications, 100);

createRoot(document.getElementById("root")!).render(<App />);

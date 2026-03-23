import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyBiEycy9D2FItl6tRx8ZvcFeKuDzDWvxIA",
  authDomain: "sashi-c5209.firebaseapp.com",
  databaseURL: "https://denitrox-cheat-default-rtdb.firebaseio.com",
  projectId: "sashi-c5209",
  storageBucket: "sashi-c5209.firebasestorage.app",
  messagingSenderId: "966337172033",
  appId: "1:966337172033:web:685d0556697e107adeacc0",
  measurementId: "G-L9ZMF6BCJ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
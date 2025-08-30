import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
apiKey: "AIzaSyBW-4Cr7YN7-RsyZFCRb7I7VubT6umx-lw",
  authDomain: "bookhive-3a803.firebaseapp.com",
  projectId: "bookhive-3a803",
  storageBucket: "bookhive-3a803.firebasestorage.app",
  messagingSenderId: "1073327705956",
  appId: "1:1073327705956:web:62330b42d25777c82a3471",
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

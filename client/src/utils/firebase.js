import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCalKsW8--NlHMfx_Wj0xSCHci5OVMv-Qg",
  authDomain: "interviewiq-f275e.firebaseapp.com",
  projectId: "interviewiq-f275e",
  storageBucket: "interviewiq-f275e.firebasestorage.app",
  messagingSenderId: "737622637807",
  appId: "1:737622637807:web:fc1c220aae738117a1af1a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
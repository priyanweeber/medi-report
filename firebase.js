const firebaseConfig={
  apiKey:"YOUR_KEY",
  authDomain:"YOUR_DOMAIN",
  projectId:"YOUR_ID",
  storageBucket:"YOUR_BUCKET",
  messagingSenderId:"YOUR_SENDER",
  appId:"YOUR_APPID"
};

firebase.initializeApp(firebaseConfig);
const storage=firebase.storage();
// Firebase v10 modular
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getStorage, ref, uploadBytes } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET",
  appId: "YOUR_APPID"
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
export { ref, uploadBytes };
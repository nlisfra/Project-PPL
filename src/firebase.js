// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAHf7XYtMWLqhpNplUjysdY0q4-eBS5n0Q",
  authDomain: "lulusin-c7f27.firebaseapp.com",
  projectId: "lulusin-c7f27",
  storageBucket: "lulusin-c7f27.firebasestorage.app",
  messagingSenderId: "378840974208",
  appId: "1:378840974208:web:3f6e62ecfe6cf52053b765",
  measurementId: "G-YWT3CD0GTJ",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const messaging = getMessaging(app);

/**
 * Minta permission & ambil token
 */
export async function requestFirebaseNotificationPermission(vapidKey) {
  try {
    const permission = await Notification.requestPermission();

    // HARUS "granted", bukan "Diberikan"
    if (permission !== "granted") {
      throw new Error("Izin notifikasi tidak diberikan pengguna");
    }

    const token = await getToken(messaging, {
      vapidKey:
        "BJo__uTtbSqqE6q5CKdIWVBgPrvj0k9e5Xuvqs298XQxuW-Mz4R3LMeMMBLwCCZULvrxbEZQa_Fz3OZPgCYQV-g",
    });

    if (!token) {
      throw new Error("Token FCM tidak tersedia");
    }

    return token;
  } catch (err) {
    console.error("FCM permission/token error:", err);
    throw err;
  }
}

/**
 * Listener pesan saat tab aktif
 */
export function onMessageListener(callback) {
  return onMessage(messaging, (payload) => {
    callback(payload);
  });
}

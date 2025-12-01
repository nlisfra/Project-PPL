// public/firebase-messaging-sw.js
importScripts(
  "https://www.gstatic.com/firebasejs/10.6.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.6.0/firebase-messaging-compat.js"
);

// Inisialisasi (sama config seperti src/firebase.js)
firebase.initializeApp({
  apiKey: "AIzaSyAHf7XYtMWLqhpNplUjysdY0q4-eBS5n0Q",
  authDomain: "lulusin-c7f27.firebaseapp.com",
  projectId: "lulusin-c7f27",
  storageBucket: "lulusin-c7f27.firebasestorage.app",
  messagingSenderId: "378840974208",
  appId: "1:378840974208:web:3f6e62ecfe6cf52053b765",
  measurementId: "G-YWT3CD0GTJ",
});

const messaging = firebase.messaging();

// Menangani pesan background
messaging.onBackgroundMessage(function (payload) {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload
  );

  const notificationTitle = payload.notification?.title || "Lulusin Notifikasi";
  const notificationOptions = {
    body: payload.notification?.body || "Ayo! Semangat mencapai tujuanmu!",
    icon: payload.notification?.icon || "/1.png",
    data: payload.data || {}, // penting: kirim data di payload.data
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Ketika user klik notifikasi -> buka /home atau URL dari payload.data.url
self.addEventListener("notificationclick", function (event) {
  console.log("[firebase-messaging-sw.js] Notification click:", event);
  event.notification.close();

  const targetUrl =
    (event.notification &&
      event.notification.data &&
      event.notification.data.url) ||
    "/home";

  // fokuskan tab kalau sudah terbuka atau buka baru
  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          // jika ada yang url-nya sudah cocok -> fokus
          try {
            if (client.url.includes(targetUrl) && "focus" in client) {
              return client.focus();
            }
          } catch (err) {
            // ignore cross-origin issues
          }
        }
        // jika tidak ada, buka tab baru
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
  );
});

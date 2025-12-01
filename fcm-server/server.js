// server.js — Backend FCM

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import admin from "firebase-admin";

// Load environment variables
dotenv.config();

// Initialize firebase-admin
admin.initializeApp({
  credential: admin.credential.cert("./serviceAccountKey.json"),
});

// Firestore
const db = admin.firestore();

// Express app
const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// SEND PUSH NOTIFICATION
// ===============================
app.post("/send", async (req, res) => {
  try {
    const { title, body, userId, data } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId wajib diisi" });
    }

    // ambil fcmToken user dari Firestore
    const userRef = await db.collection("users").doc(userId).get();
    const user = userRef.data();

    if (!user || !user.fcmToken) {
      return res.status(404).json({ error: "Token FCM tidak ditemukan" });
    }

    const message = {
      token: user.fcmToken,
      notification: {
        title: title || "Notifikasi",
        body: body || "Ini pesan dari Lulusin!",
      },
      data: {
        click_action: "FLUTTER_NOTIFICATION_CLICK",
        page: data?.page || "/home", // default redirect ke /home
        extra: data?.extra || "",
      },
      android: {
        priority: "high",
      },
      webpush: {
        fcmOptions: {
          link: data?.page || "/home",
        },
      },
    };

    // kirim notifikasi
    const response = await admin.messaging().send(message);

    return res.json({
      success: true,
      messageId: response,
    });
  } catch (err) {
    console.error("FCM error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// ===============================
// START SERVER
// ===============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`FCM Server berjalan di port ${PORT}`);
});

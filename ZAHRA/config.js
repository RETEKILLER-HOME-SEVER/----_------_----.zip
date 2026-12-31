// ================================================================
//   ZANG X — Konfigurasi Lengkap (config.js)
//   Taruh file ini di folder yang sama dengan zang.js
// ================================================================

export default {
  // ── Identitas & Nomor Bot ─────────────────────────────────────
  botName: "ZANG X Bot",
  botNumber: "6283892978340",           // Nomor WhatsApp Bot (diawali 62, tanpa +)
  adminNumber: ["6287752910121"],       // Daftar nomor Owner/Admin (boleh array atau string)
  mode: "public",                       // "public" | "self"
  botOnline: true,
  welcomeOn: false,
  antiCall: false,
  cbiru: false,                         // Centang biru otomatis
  requireSewa: false,                   // true = wajib sewa aktif di grup

  // ── Folder & Stiker ───────────────────────────────────────────
  sessionDir: "./session",
  tempDir: "./temp",
  stickerPack: "Z̅A̅H̅R̅A̅ L̅O̅H̅ I̅N̅I̅",
  stickerAuthor: "ƠŴŇĘŘ 6283892978340",
  kontakAdminUrl: "https://wa.me/6287752910121",
  saluranUrl: "",

  // ── API Autoresbot (opsional untuk fitur remini/tools tertentu)
  APIKEY: "",

  // ── PAYMENT GATEWAY: FINTAR QRIS (https://api.fintar.id) ──────
  // Cara mendapatkan API Key Fintar:
  //   1. Daftar / login di Dashboard Fintar (fintar.id)
  //   2. Masuk menu Developers / API Keys -> salin key (ft_live_... atau ft_test_...)
  //   3. Tempel di kolom apiKey di bawah ini, ATAU kirim lewat chat WA Owner:
  //      setfintar ft_live_xxxxxxxxxxxx [WebhookSecret]
  //   4. (Opsional) Pasang Webhook URL di Dashboard Fintar:
  //      http://IP-ATAU-DOMAIN:3000/api/fintar/webhook
  fintar: {
    apiKey: "ft_live_ISI_API_KEY_FINTAR_KAMU",
    webhookSecret: "",                  // Opsional: secret signature webhook Fintar (atau set env FINTAR_WEBHOOK_SECRET)
    isLive: true,                       // true = ft_live_..., false = ft_test_...
    customerName: "Pelanggan ZangBot",
    customerEmail: "customer@zangbot.id",
    timeoutMenit: 10,                   // Batas waktu QRIS aktif (menit)
    intervalDetik: 5,                   // Jeda cek status otomatis (detik)
  },

  // ── PAYMENT ALTERNATIF: PAY VANSS (Auto-detect Notifikasi HP) ─
  // Jika enabled: true + secret + qris terisi, bot memakai PAY VANSS sebagai prioritas QRIS
  payvanss: {
    enabled: false,
    secret: "",
    qris: "",
    timeoutMenit: 10,
  },

  // ── KECERDASAN BUATAN (OpenRouter + Gemini + Pollinations) ────
  // Tips:
  //   - Untuk video AI asli (Gemini Omni / Veo) & edit foto langsung di OpenRouter butuh saldo minimal $1.00
  //   - Bisa juga pakai Gemini API Key gratis/berbayar via WA: ai setgeminikey AIza...
  //   - Atau Pollinations Key via WA: ai setpollkey <key>
  ai: {
    aktif: false,
    openrouterApiKey: "",               // Isi sk-or-v1-... atau via WA: ai setkey <key>
    geminiApiKey: "",                   // Isi AIza... atau via WA: ai setgeminikey <key>
    pollinationsApiKey: "",             // Opsional: gen.pollinations.ai Bearer key
    apiKeys: [],                        // Opsional: multi API key cadangan [ "sk-or-v1-...", ... ]
    baseUrl: "https://openrouter.ai/api/v1",
    siteUrl: "https://zangbot.id",
    models: {
      chat: "",                         // Kosongkan = auto pilih model terbaik/gratis
      kode: "",
      gambar: "",
      video: "",                        // Contoh: "google/gemini-omni-1.2-flash" atau "google/veo-3.1-fast"
    },
  },

  // ── KLING AI (Model ZAHRA — https://api.klingai.com) ──────────
  // Cara pasang dari WA Owner:
  //   ai setkling <ACCESS_KEY> <SECRET_KEY>
  // Cek status: ai status / cekkling
  kling: {
    accessKey: "",                      // Access Key dari console.klingai.com
    secretKey: "",                      // Secret Key dari console.klingai.com
    baseUrl: "https://api.klingai.com", // Atau "https://api-singapore.klingai.com"
    imageModel: "kling-v2-1",
    videoModel: "kling-v2-master",
  },

  // ── PTERODACTYL PANEL (untuk fitur buypanel / cekserver) ──────
  pterodactyl: {
    panelUrl: "https://panel-kamu.com", // Tanpa garis miring di akhir
    apiKey: "",                         // Application API Key (PLTA)
    pltc: "",                           // Client API Key (PLTC) opsional untuk cekserver
    nestId: 1,
    eggId: 15,
    locationId: 1,
    dockerImage: "ghcr.io/parkervcp/yolks:nodejs_20",
    startup: "npm start",
    environment: {
      INST: "npm",
      USER_UPLOAD: "0",
      AUTO_UPDATE: "0",
      CMD_RUN: "npm start",
    },
  },

  // ── WEB API & WEBHOOK SERVER ──────────────────────────────────
  webApi: {
    port: 3000,                         // Port HTTP server (untuk /api/fintar/webhook & Web Bot)
    formSecret: "ganti-rahasia-panjang-min-12-karakter",
  },

  // ── AUTOCLIP (opsional) ───────────────────────────────────────
  autoclip: {
    maxDurationSec: 1800,
    clipLengthSec: 45,
  },
};

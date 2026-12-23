# PhishGuard: deteksi dan blocking phishing dua lapis
- Layer 1: Naive Bayes (n-gram) menilai URL.
- Layer 2: Gemini menilai pengirim, subjek, isi, dan link email di Gmail.

Alur: Ekstensi -> server Flask lokal -> model NB / Gemini. API key hanya ada di server.

## Cara menjalankan
1. `python -m venv venv`, aktifkan, lalu `pip install -r backend/requirements.txt`
2. Unduh dataset Kaggle "Phishing Site URLs" (taruntiwarihp) ke folder `model/`.
3. Jalankan semua sel `model/phishing_nb.ipynb`, salin `model.joblib` ke `backend/`.
4. Salin `backend/.env.example` menjadi `backend/.env`, isi API key dari Google AI Studio.
5. `python backend/app.py`
6. Chrome `chrome://extensions` (Edge `edge://extensions`) -> Developer mode -> Load unpacked -> folder `extension`.

## Keterbatasan
NB bisa salah blokir atau lolos; dataset tidak mencakup pola terbaru. Selektor Gmail bisa berubah.
Jika server mati, halaman tidak diblokir. Isi email dikirim ke Gemini, jadi pakai email uji.

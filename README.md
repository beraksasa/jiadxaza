# jiadxaza

## Mobile Legends login helper

Script ini membuka halaman login Mobile Legends, mengisi email/password dari `.env`, lalu berhenti supaya CAPTCHA bisa diselesaikan manual.

CAPTCHA/anti-bot tidak dibypass atau disolve otomatis.

### Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Isi `.env`:

```env
ML_EMAIL=email-kamu@example.com
ML_PASSWORD=password-kamu
```

### Run

```bash
npm run login:ml
```

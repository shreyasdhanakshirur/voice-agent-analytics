# Voice Agent Analytics Dashboard

A React + TypeScript web application that visualizes call analytics for voice agents with customizable charts and persistent user preferences.

---

## ✨ Features

- 📊 Call analytics dashboard with charts
- ✏️ Editable chart values (Call Duration Analysis)
- 📧 Email-based user identification
- 💾 Persistent storage using Supabase
- 🔁 Overwrite confirmation for existing values
- 🎨 Modern SaaS-style UI inspired by Superbryn

---

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Backend as a Service**: Supabase
- **Hosting**: Vercel

---

## 🧪 How It Works

1. User edits chart values
2. User is prompted for email before saving
3. Values are saved in Supabase against the email
4. On next save attempt:
   - Previous values are shown
   - User is asked to confirm overwrite

---

## 🚀 Running Locally

```bash
npm install
npm run dev

# 🦷 Shree Dental Care — Complete Website + Admin Dashboard

A **premium, production-ready dental clinic website** with a full **Doctor Admin Dashboard** built with Next.js 14, TypeScript, Tailwind CSS, Firebase, and Recharts.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [What's Included](#whats-included)
3. [Tech Stack](#tech-stack)
4. [Folder Structure](#folder-structure)
5. [Quick Start](#quick-start)
6. [Environment Variables Setup](#environment-variables-setup)
7. [Firebase Setup (Required for Admin)](#firebase-setup)
8. [Admin Dashboard Guide](#admin-dashboard-guide)
9. [Website Customization Guide](#website-customization-guide)
10. [Deployment on Vercel (Free)](#deployment-on-vercel)
11. [Troubleshooting](#troubleshooting)

---

## Project Overview

**Shree Dental Care** is a full-stack dental clinic solution:

- **Public Website** — Premium patient-facing site with EN/Marathi bilingual support
- **Admin Dashboard** — Doctor-only panel for managing appointments, patients, analytics

---

## What's Included

### 🌐 Public Website
| Section | Features |
|---|---|
| Hero | Full-screen, transparent navbar, 3 CTA buttons |
| Appointment Form | Saves to Firebase or localStorage |
| Services | 7 dental services with hover animations |
| Why Us | Dark gradient section |
| Gallery | Horizontal slider with before/after |
| Testimonials | Slider with pagination dots |
| Symptom Checker | Interactive symptom → treatment tool |
| Dental Tips | Expandable horizontal slider |
| Smile Quiz | 4-option health quiz |
| FAQ | Two-column accordion with WhatsApp CTA |
| Contact | Map + premium WhatsApp/Emergency buttons |
| Footer | Animated top bar, social links, emergency badge |
| Floating Buttons | WhatsApp chatbot popup + Emergency call popup |
| Day/Night Mode | System-aware, persistent toggle in navbar |

### 🔐 Admin Dashboard (`/admin`)
| Page | Features |
|---|---|
| `/admin/login` | Firebase auth, dark mode, demo mode |
| `/admin/dashboard` | Stats cards, bar chart, area chart, today's schedule |
| `/admin/appointments` | Table with search/filter/pagination, status update, modal, CSV+PDF export |
| `/admin/patients` | Unique patient cards, visit count, quick call/WA |
| `/admin/settings` | Clinic info, notifications, Firebase config status |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | App Router, SSR, file-based routing |
| **TypeScript** | Type safety throughout |
| **Tailwind CSS** | Utility styling |
| **Firebase Auth** | Admin login / session management |
| **Firebase Firestore** | Real-time appointment database |
| **Recharts** | Bar + Area charts in dashboard |
| **i18next** | English / Marathi translations |
| **jsPDF + autoTable** | PDF export of appointments |
| **date-fns** | Date utilities |
| **Vercel** | Free hosting |

---

## Folder Structure

```
shree-dental-care/
├── public/
│   └── images/
│       ├── gallery/        ← Before/after patient photos
│       ├── doctors/        ← Doctor profile photos
│       └── logo.png        ← Clinic logo
│
├── src/
│   ├── app/
│   │   ├── layout.tsx      ← Root layout with ThemeProvider
│   │   ├── page.tsx        ← Public website homepage
│   │   └── admin/
│   │       ├── layout.tsx      ← Admin route isolation
│   │       ├── page.tsx        ← Redirects to /admin/dashboard
│   │       ├── login/
│   │       │   └── page.tsx    ← Firebase login page
│   │       ├── dashboard/
│   │       │   └── page.tsx    ← Stats + charts + schedule
│   │       ├── appointments/
│   │       │   └── page.tsx    ← Full appointment management
│   │       ├── patients/
│   │       │   └── page.tsx    ← Patient list + cards
│   │       └── settings/
│   │           └── page.tsx    ← Clinic + Firebase settings
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Appointment.tsx
│   │   ├── Services.tsx
│   │   ├── WhyUs.tsx
│   │   ├── Gallery.tsx
│   │   ├── Testimonials.tsx
│   │   ├── SymptomChecker.tsx
│   │   ├── DentalTips.tsx
│   │   ├── SmileQuiz.tsx
│   │   ├── FAQ.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   └── admin/
│   │       ├── AdminLayout.tsx       ← Sidebar + topbar shell
│   │       ├── StatsCard.tsx         ← Metric card component
│   │       └── AppointmentModal.tsx  ← Full appointment detail modal
│   │
│   ├── hooks/
│   │   ├── useAuth.ts              ← Firebase auth hook
│   │   └── useAppointments.ts      ← Firestore real-time hook + demo data
│   │
│   ├── types/
│   │   └── admin.ts                ← TypeScript interfaces
│   │
│   ├── lib/
│   │   ├── firebase.ts             ← Firebase init (Auth + Firestore)
│   │   ├── i18n.ts                 ← i18next config
│   │   └── ThemeContext.tsx        ← Day/night mode context
│   │
│   ├── locales/
│   │   ├── en.json                 ← English translations
│   │   └── mr.json                 ← Marathi translations
│   │
│   └── styles/
│       └── globals.css             ← Global CSS + dark mode variables
│
├── .env.example            ← Copy to .env.local
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## Quick Start

### Step 1 — Install Node.js
Download Node.js v18+ from https://nodejs.org

### Step 2 — Install dependencies
```bash
cd shree-dental-care
npm install
```

### Step 3 — Setup environment
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

### Step 4 — Run locally
```bash
npm run dev
```

Open: **http://localhost:3000** (website) | **http://localhost:3000/admin** (dashboard)

---

## Environment Variables Setup

Open `.env.local` and update:

```env
# Clinic info (shown on website)
NEXT_PUBLIC_CLINIC_NAME="Shree Dental Care"
NEXT_PUBLIC_CLINIC_PHONE="+91 98765 43210"
NEXT_PUBLIC_WHATSAPP_NUMBER="919876543210"   ← digits only, no + or spaces

# Firebase (required for admin real data)
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSy..."
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789"
NEXT_PUBLIC_FIREBASE_APP_ID="1:123:web:abc"
```

> ⚠️ Never commit `.env.local` to GitHub — it's in `.gitignore`

---

## Firebase Setup

Firebase is required for the Admin Dashboard real-time features. The dashboard works with **demo data** without Firebase.

### Step 1 — Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click **Add project** → name it (e.g. `shree-dental-care`)
3. Disable Google Analytics → **Create project**

### Step 2 — Enable Authentication
1. Sidebar → **Authentication** → **Get Started**
2. Click **Email/Password** → Enable → Save
3. Click **Users** tab → **Add user**
4. Enter: `doctor@shreedental.com` + a secure password
5. This is your admin login credential

### Step 3 — Enable Firestore
1. Sidebar → **Firestore Database** → **Create database**
2. Choose **Start in test mode** (30-day open access)
3. Select server location → **Done**

### Step 4 — Get Config Values
1. Project Settings (gear icon) → **Your apps** → Web app (`</>`)
2. Register app → copy the `firebaseConfig` object values
3. Paste into `.env.local`

### Step 5 — Firestore Security Rules (Production)
After testing, update rules in Firebase Console → Firestore → Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /appointments/{id} {
      allow read, write: if request.auth != null;
      allow create: if true; // Allow public form submissions
    }
  }
}
```

### Firestore Data Structure
Appointments are stored in the `appointments` collection:
```json
{
  "name": "Patient Name",
  "mobile": "+91 98765 43210",
  "date": "2024-12-25",
  "treatment": "Root Canal Treatment",
  "message": "Severe toothache",
  "status": "pending",
  "doctorNotes": "",
  "isEmergency": false,
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## Admin Dashboard Guide

### Accessing the Dashboard
- URL: `http://localhost:3000/admin`
- Auto-redirects to `/admin/login`
- After login → `/admin/dashboard`

### Demo Mode (No Firebase)
If Firebase is not configured, the dashboard loads with **8 demo appointments** so you can explore all features immediately.

### Dashboard Features

#### Stats Cards
6 metric cards: Total, Pending, Confirmed, Completed, Today, Cancelled — with trend indicators.

#### Charts
- **Weekly Bar Chart** — Last 7 days, total vs completed
- **Monthly Area Chart** — 6-month patient growth trend

#### Appointments Table (`/admin/appointments`)
- 🔍 **Search** — by name, mobile, or treatment
- 📅 **Date Filter** — pick any date
- 🏷️ **Status Filter** — quick pill buttons
- 📄 **Pagination** — 8 per page
- 📊 **Export CSV** — download all filtered data
- 📄 **Export PDF** — formatted appointment report
- 👁 **View Details** — click any row or the eye icon
- 📞 **Quick Call** — direct phone link
- 💬 **Quick WhatsApp** — opens WA chat
- 📋 **Copy Number** — copies to clipboard

#### Appointment Modal
- View full patient info
- Add/edit doctor notes
- Update status (Pending/Confirmed/Completed/Cancelled)
- Delete appointment (with confirm step)
- Quick action buttons

#### Patients Page (`/admin/patients`)
- Unique patients derived from appointment records
- Shows visit count, all treatments, last visit date
- Call / WhatsApp quick actions per patient

#### Settings Page (`/admin/settings`)
- Edit clinic info (name, phone, address)
- Toggle email/SMS notification preferences
- View Firebase config status

### Appointment Status Flow
```
Pending → Confirmed → Completed
                  ↘ Cancelled
```

---

## Website Customization Guide

### Change Clinic Details
Edit `.env.local`:
```env
NEXT_PUBLIC_CLINIC_NAME="Your Clinic Name"
NEXT_PUBLIC_CLINIC_PHONE="+91 XXXXX XXXXX"
NEXT_PUBLIC_WHATSAPP_NUMBER="91XXXXXXXXXX"
```

### Change Text / Translations
- English: `src/locales/en.json`
- Marathi: `src/locales/mr.json`

### Add Services
Open `src/locales/en.json` → `services.list` array → add `{ "icon": "🦷", "title": "...", "desc": "..." }`

### Add Testimonials
Open `src/locales/en.json` → `testimonials.list` → add new object with initials, name, role, text, rating, color.

### Upload Images
- Gallery: `/public/images/gallery/before-1.jpg`, `after-1.jpg`
- Doctors: `/public/images/doctors/dr-name.jpg`
- Logo: `/public/images/logo.png`

### Recommended Image Sizes
| Type | Size | Format |
|---|---|---|
| Hero / Clinic photo | 1200×800px | JPG/WebP |
| Doctor photos | 400×400px | JPG/WebP |
| Gallery before/after | 600×450px | JPG/WebP |
| Logo | 200×200px | PNG (transparent) |

---

## Deployment on Vercel (Free)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/shree-dental-care.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com → Sign up free
2. **Add New Project** → Import your GitHub repo
3. Vercel auto-detects Next.js → click **Deploy**

### Step 3 — Add Environment Variables
1. Vercel Dashboard → Project → **Settings** → **Environment Variables**
2. Add all variables from your `.env.local`
3. **Redeploy** from the Deployments tab

### Step 4 — Admin Access in Production
- Visit: `https://yourproject.vercel.app/admin`
- Login with the Firebase email/password you created

---

## Troubleshooting

### Firebase: "auth/invalid-credential"
→ Double-check email/password in Firebase Console → Authentication → Users

### Firebase: Module not found
→ Run `npm install firebase` — the firebase package must be installed

### Recharts: Hydration errors
→ Already handled with `transpilePackages: ['recharts']` in `next.config.js`

### Admin shows demo data even with Firebase configured
→ Check `.env.local` has all 6 `NEXT_PUBLIC_FIREBASE_*` keys correctly filled
→ Restart dev server after changing `.env.local`: `npm run dev`

### PDF export fails
→ Run `npm install jspdf jspdf-autotable` — these are optional packages

### "Module not found: firebase/firestore"
→ Run `npm install` to install all dependencies including firebase

### Images not showing
→ Files must be inside `/public/` folder
→ Reference as `/images/filename.jpg` (without "public" in the path)

### Vercel build fails
→ Ensure all env variables are added in Vercel Dashboard → Settings → Environment Variables
→ Check build logs for the specific error message

---

## Admin Security Notes

- Admin routes (`/admin/*`) are protected by Firebase Authentication
- Unauthenticated users are redirected to `/admin/login`
- Session persists across browser refreshes via Firebase's `onAuthStateChanged`
- In production, update Firestore rules to require authentication (see Firebase Setup section)
- Never expose your Firebase Admin SDK private key in client-side code

---

*Built with ❤️ for Shree Dental Care, Osmanabad, Maharashtra*

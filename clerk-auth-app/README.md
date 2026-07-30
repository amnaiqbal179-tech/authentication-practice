# 🔐 Clerk Authentication App

A modern authentication application built with **Next.js 16**, **TypeScript**, and **Clerk Authentication**. This project demonstrates secure user authentication using Clerk with Google Sign-In, protected routes, and a user dashboard.

---

## 🚀 Features

- User Sign Up
- User Login
- Google Authentication
- Protected Dashboard
- User Profile
- Logout Functionality
- Responsive UI
- Next.js App Router

---

## 🛠️ Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Clerk Authentication

---

## 📂 Project Structure

src/
├── app/
├── components/
├── middleware.ts
├── globals.css

---

## ⚙️ Installation

```bash
git clone <repository-url>

cd clerk-auth-app

npm install

npm run dev
```

---

## 🔑 Environment Variables

Create a `.env.local` file.

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=

CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login

NEXT_PUBLIC_CLERK_SIGN_UP_URL=/signup

NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard

NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard
```

---

## 📸 Screenshots

- Home Page
- Login Page
- Dashboard

---

## 👩‍💻 Author

Amna Iqbal
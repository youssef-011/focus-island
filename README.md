# 🌿 Focus Island

<p align="center">
  <b>A productivity app that turns your focus into real, visible growth 🌱</b><br>
  <i>Not just tracking time… but building a world.</i>
</p>

---

##  Why Focus Island?

Most productivity apps track time.
**Focus Island transforms it.**

Every focus session contributes to something bigger:
 Your island grows
 Your effort becomes visible
 Your discipline builds a world

> **Focus is no longer abstract — it becomes something you can see.**

---

##  Concept

Focus Island is built on a simple idea:

* Every session = **Growth**
* Every streak = **Evolution**
* Every user = **A unique island**

This creates a loop of:

> **Effort → Reward → Motivation → More Effort**

---

##  Current Version

<p align="center">
  <img src="https://img.shields.io/badge/version-v2.0-green"/>
  <img src="https://img.shields.io/badge/status-active-success"/>
  <img src="https://img.shields.io/badge/platform-flutter-blue"/>
  <img src="https://img.shields.io/badge/build-stable-brightgreen"/>
</p>

---

##  Features

###  Core Experience

* Deep Focus Sessions
* Island Growth System (Visual Progress 🌱 → 🌳)
* Rewards & Achievements
* Daily Rewards System
* Real Forest Progress Tracking
* Island-based immersive experience

###  User System

* Profile & Edit Profile
* Onboarding Flow
* Guest Mode *(in progress)*
* Authentication System *(upgrading)*
* Premium System
* Subscription Flow *(in progress)*

###  UI/UX Improvements

* Clean & structured navigation
* Honest UX (no fake data)
* Improved screen flow
* More polished interactions
* Better app consistency

---

##  Screenshots

###  First Impression (Onboarding)

<p align="center">
  <img src="assets/screenshots/onboarding.png" width="250"/>
</p>

---

###  Island Experience

<p align="center">
  <img src="assets/screenshots/home.png" width="250"/>
  <img src="assets/screenshots/home_extended.png" width="250"/>
</p>

---

###  Focus Setup

<p align="center">
  <img src="assets/screenshots/focus_setup_1.png" width="250"/>
  <img src="assets/screenshots/focus_setup_2.png" width="250"/>
</p>

---

###  Navigation System

<p align="center">
  <img src="assets/screenshots/drawer.png" width="250"/>
</p>

---

###  Premium

<p align="center">
  <img src="assets/screenshots/premium.png" width="250"/>
</p>

---

###  Profile

<p align="center">
  <img src="assets/screenshots/profile.png" width="250"/>
</p>

---

###  Achievements

<p align="center">
  <img src="assets/screenshots/achievements.png" width="250"/>
</p>

---

###  Ambient Sounds

<p align="center">
  <img src="assets/screenshots/ambient_sounds.png" width="250"/>
</p>

---

##  Version History

### 🟢 v2.0 (Current)

* Introduced onboarding flow
* Added Premium system
* Integrated providers with main screens
* Daily rewards logic
* Real forest system improvements
* Prepared subscription/payment flow
* Scalable architecture improvements

### 🟢 v1.5

* Navigation activation
* Profile system
* Settings improvements
* Removed fake leaderboard
* Real local forest logic

### ⚪ v1.0

* Initial UI
* Basic focus system

---

##  Tech Stack

<p align="center">
  <img src="https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white"/>
  <img src="https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white"/>
  <img src="https://img.shields.io/badge/State%20Management-Provider-green"/>
  <img src="https://img.shields.io/badge/Storage-Local-yellow"/>
</p>

---

##  Roadmap

### 🚧 Next Phase

* Google Sign-In
* Full Authentication System
* Cloud Sync
* Payment Activation
* Premium Logic Completion
* Advanced Data Persistence

###  Future Vision

* Global Leaderboard
* Social Features
* Expanded Achievement System
* More Trees & Island Elements 
* Fully immersive island world

---

##  Project Philosophy

> This app is built around one belief:

**“Consistency builds worlds.”**

Focus Island aims to make discipline:

* Visible
* Rewarding
* Addictive (in a good way)

---

## 👨‍💻 Author

**Youssef (youssef_dev)**
Building meaningful products with real impact 🚀

---

## ⭐ Support

If you like the project, consider giving it a ⭐
It helps more than you think.

---

## 📌 Status

<p align="center">
  <img src="https://img.shields.io/badge/Maintained-Yes-brightgreen"/>
</p>

Actively evolving alongside real-world usage and learning journey.


## Backend development

The Node.js backend runs with `cd backend`, `npm ci`, and `npm start`. Copy `.env.example` to `.env` and keep real values private. Use `npm test` for the credential-free backend checks. Flutter Web may use a loopback origin in development; production browser origins must be listed exactly in `CORS_ALLOWED_ORIGINS`. Native clients and provider webhooks do not require a browser Origin. The development OTP and payment integration are opt-in, disabled by default; do not expose payment endpoints publicly before the security review in [SECURITY.md](SECURITY.md). No live payment or delivery is exercised by CI.

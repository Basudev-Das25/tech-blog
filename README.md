# 📰 Tech Blog Website — Next.js & TypeScript

A modern, fast, and SEO-optimized tech blog website built with **Next.js (App Router)**, **TypeScript**, and **custom CSS**.  
The project focuses on **performance**, **accessibility**, and **clean architecture** while meeting all functional and SEO requirements of the technical assessment.

---

## 🔗 Live Demo & Repository

- **Live URL:** https://your-vercel-url.vercel.app  
- **GitHub Repository:** https://github.com/your-username/tech-blog  

> **Note:** Replace the URLs above after deployment.

---

## 📌 Project Overview

This project implements a responsive tech blog that fetches articles from a public API and provides:

- 🔍 Search across article content  
- 🏷️ Category-based filtering  
- 📖 Accessible article modal view  
- 🧠 SEO best practices (metadata, structured data, image optimization)  
- 🚀 High Lighthouse scores across performance, SEO, accessibility, and best practices  

The goal was to build a **production-quality frontend**, not just a visual demo.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (Latest, App Router)
- **Language:** TypeScript
- **Styling:** Custom CSS (no Tailwind or UI libraries)
- **Image Optimization:** Next.js `<Image />`
- **Deployment:** Vercel (Free Tier)
- **Version Control:** Git & GitHub

---

## ✨ Features

### 🏠 Home Page
- Semantic layout using `<header>`, `<main>`, `<section>`, `<article>`, and `<footer>`
- Hero section introducing the content
- Responsive article grid (mobile, tablet, desktop)

---

### 🔍 Search Functionality
- Searches across:
  - Title
  - Description
  - Full article content (`content_text`)
- Case-insensitive
- Displays number of results
- Graceful **“No results found”** message

---

### 🏷️ Category Filter
- Categories derived dynamically from fetched articles
- Includes an **“All”** category
- Active category is visually highlighted
- Works seamlessly with search

---

### 📖 Article Modal
- Opens full article content in a modal
- Can be closed via:
  - Close button
  - `ESC` key
  - Clicking outside the modal
- Keyboard-accessible and focus-safe

---

### 📱 Responsive Design
- **Mobile:** 1 column  
- **Tablet:** 2 columns  
- **Desktop:** 3 columns  

Implemented using **CSS Grid** without external frameworks.

---

## 🔄 Data Fetching & Architecture

- Blog data is fetched **server-side** using a **Server Component**
- Exactly **10 articles** are fetched from the API:

```txt
https://api.slingacademy.com/v1/sample-data/blog-posts?offset=0&limit=10

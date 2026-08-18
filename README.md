# 📊 Darkpan Dashboard

A modern, responsive, and professional **Admin Dashboard** built with **Next.js, TypeScript, Tailwind CSS, Redux Toolkit, TanStack React Query, and Swiper.js**.

This project demonstrates modern frontend development practices, reusable component architecture, responsive layouts, global state management, dark mode, data visualization, and interactive UI components.

---

## 🌐 Live Demo

Experience the live version of **Darkpan Dashboard**:

<p align="center">

<a href="https://dashboard-nextjs-typescript-tailwin.vercel.app/">
    🚀 Live Demo
  </a>

</p>

---

## ✨ Features

* 📊 Modern Admin Dashboard
* 📱 Fully Responsive Design
* 🌙 Dark / Light Mode
* 🧭 Responsive Sidebar Navigation
* 📈 Charts & Data Visualization
* 👤 User Profile Section
* 📝 Sign Up Page
* 🎠 Swiper.js Slider
* ⬆️ Scroll To Top Button
* 🔄 Loading Screen
* 🎨 Tailwind CSS Styling
* 🧩 Reusable React Components
* 🔷 TypeScript Type Safety
* 🗃️ Redux Toolkit State Management
* 🔄 TanStack React Query
* 🚀 Vercel Deployment

---

## 🛠️ Tech Stack

| Technology              | Purpose                       |
| ----------------------- | ----------------------------- |
| ⚛️ React                | UI development                |
| ▲ Next.js               | React framework & App Router  |
| 🔷 TypeScript           | Type-safe development         |
| 🎨 Tailwind CSS         | Styling & responsive design   |
| 🗃️ Redux Toolkit       | Global state management       |
| 🔄 TanStack React Query | Server-state management       |
| 🎠 Swiper.js            | Sliders & interactive content |
| 🎯 React Icons          | UI icons                      |
| ☁️ Vercel               | Deployment                    |

---

## 📸 Screenshots

### 🏠 Dashboard

<div align="center">
  <img
    src="./screenshots/dashboard.png"
    alt="Darkpan Dashboard"
    width="900"
  />
</div>

<br />

### 📊 Charts

<div align="center">
  <img
    src="./screenshots/charts.png"
    alt="Charts Page"
    width="900"
  />
</div>

<br />

### 📝 Sign Up

<div align="center">
  <img
    src="./screenshots/sign-up.png"
    alt="Sign Up Page"
    width="900"
  />
</div>

<br />

### 🌙 Dark Mode

<div align="center">
  <img
    src="./screenshots/dark-mode.png"
    alt="Dark Mode Dashboard"
    width="900"
  />
</div>

---

## 📱 Responsive Design

The dashboard is designed to work across different screen sizes:

* 🖥️ Desktop
* 💻 Laptop
* 📱 Tablet
* 📱 Mobile

Tailwind CSS responsive utilities are used throughout the application to create flexible and adaptive layouts.

---

## 🌙 Dark Mode

The application includes a complete **Dark / Light Mode** experience.

Theme functionality is handled through reusable components:

```text
components/
├── ThemeProvider.tsx
└── ThemeToggle.tsx
```

The interface dynamically adapts backgrounds, text colors, borders, and other UI elements based on the selected theme.

---

## 🧭 Sidebar Navigation

The dashboard includes a responsive sidebar with navigation links for:

* Dashboard
* Charts
* Sign Up

The sidebar state is managed globally with **Redux Toolkit**.

Available actions:

```text
openSidebar()
closeSidebar()
toggleSidebar()
```

---

## 📊 Charts

The project includes a dedicated Charts page for data visualization.

Charts functionality is separated into:

```text
components/Charts.tsx
```

This keeps the visualization logic reusable and maintainable.

---

## 🎠 Swiper.js

Swiper.js is used to create responsive and interactive sliders.

The implementation supports:

* Responsive slides
* Smooth transitions
* Touch interaction
* Desktop and mobile layouts

---

## ⬆️ Scroll To Top

The reusable `ScrollToTop.tsx` component allows users to smoothly return to the top of the page after scrolling.

---

## ⏳ Loading Screen

A reusable loading screen is included to improve the user experience while application content is loading.

```text
components/LoadingScreen.tsx
```

---

## 🧠 State Management

Redux Toolkit manages global UI state.

### Redux Structure

```text
redux/
├── menuSlice.ts
├── sidebarSlice.ts
└── store.ts
```

### Sidebar State

```text
openSidebar()
closeSidebar()
toggleSidebar()
```

This approach keeps sidebar behavior centralized and reusable.

---

## 🔄 TanStack React Query

TanStack React Query is integrated into the project to provide a scalable architecture for asynchronous and server-side data.

It can be extended for:

* API requests
* Data caching
* Background refetching
* Loading states
* Error handling
* Server synchronization

---

## 📂 Project Structure

```text
Dashboard-nextjs-typescript-tailwindcss-swiperjs/
│
├── app/
│   │
│   ├── (dashboard)/
│   │   ├── charts/
│   │   │   └── page.tsx
│   │   │
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   │
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── favicon.ico
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── Charts.tsx
│   ├── Dashboard.tsx
│   ├── DashboardLayout.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── LoadingScreen.tsx
│   ├── Provider.tsx
│   ├── ScrollToTop.tsx
│   ├── Sidebar.tsx
│   ├── SignUp.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
│
├── public/
│   ├── images/
│   │   ├── formal-photo.jpg
│   │   ├── nature1.jpg
│   │   ├── nature2.jpg
│   │   ├── nature3.jpg
│   │   └── nature4.jpg
│   │
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── redux/
│   ├── menuSlice.ts
│   ├── sidebarSlice.ts
│   └── store.ts
│
├── screenshots/
│   ├── dashboard.png
│   ├── dark-mode.png
│   ├── charts.png
│   ├── signup.png
│   └── responsive.png
│
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mohammadjmweb/Dashboard-nextjs-typescript-tailwindcss-swiperjs.git
```

### 2. Navigate to the project

```bash
cd Dashboard-nextjs-typescript-tailwindcss-swiperjs
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

```text
http://localhost:3000
```

---

## 📦 Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

---

## 🏗️ Architecture

The project uses the **Next.js App Router** and a dedicated `(dashboard)` route group.

```text
app/
│
├── layout.tsx
│
└── (dashboard)/
    │
    ├── layout.tsx
    ├── page.tsx
    │
    ├── charts/
    │   └── page.tsx
    │
    └── signup/
        └── page.tsx
```

The `(dashboard)` route group allows dashboard pages to share a common layout without affecting their URL structure.

Reusable UI components are organized inside `components/`, while global state is managed through Redux Toolkit inside `redux/`.

---

## 🎯 Main Pages

### 🏠 Dashboard

The main dashboard provides an overview of important information and dashboard widgets.

### 📊 Charts

A dedicated page for displaying data visualizations.

### 📝 Sign Up

A responsive user registration interface.

---

## 🔮 Future Improvements

* 🔐 Authentication & Authorization
* 👥 User Management
* 🗄️ Database Integration
* 🌐 REST API Integration
* 🔔 Notification System
* 📊 Advanced Analytics
* 📅 Advanced Calendar
* 👤 User Profile Management
* ⚙️ Dashboard Settings
* 🌍 Internationalization
* 🧪 Unit & Integration Testing
* 🚀 Performance Optimization

---

## 📚 What I Learned

Building this project helped me strengthen my skills in:

* Next.js App Router
* React component architecture
* TypeScript
* Tailwind CSS
* Redux Toolkit
* TanStack React Query
* Swiper.js
* Responsive web design
* Dark mode
* Reusable component architecture
* Global state management
* Dashboard UI development
* Git & GitHub
* Vercel deployment

---

## 🚀 Deployment

The application is deployed using **Vercel**.

<div align="center">

<a href="https://dashboard-nextjs-typescript-tailwin.vercel.app/" target="_blank">
  🚀 <strong>Visit Live Dashboard</strong>
</a>

</div>

---

## 👨‍💻 Author

### Mohammad Jm

Frontend Developer focused on building modern, responsive, and scalable web applications using React, Next.js, TypeScript, and modern frontend technologies.

<div align="center">

<a href="https://github.com/mohammadjmweb" target="_blank">
  💻 GitHub
</a>

  •  

<a href="https://dashboard-nextjs-typescript-tailwin.vercel.app/" target="_blank">
  🚀 Live Demo
</a>

</div>

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

Your support is greatly appreciated!

---

## 📄 License

This project was created for **educational and portfolio purposes**.

Feel free to explore the source code and use the project as inspiration for your own frontend projects.

<br />

<div align="center">

<a href="https://dashboard-nextjs-typescript-tailwin.vercel.app/" target="_blank">
  🚀 <strong>Live Demo</strong>
</a>

  •  

<a href="https://github.com/mohammadjmweb/Dashboard-nextjs-typescript-tailwindcss-swiperjs" target="_blank">
  💻 <strong>GitHub</strong>
</a>

</div>

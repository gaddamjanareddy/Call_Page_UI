# CallUI

A simple and elegant **Call Widget UI** built using **React 19**, **Vite**, and **TailwindCSS**.
This widget includes a floating call button, a popup widget, and a dialog box with multiple tabs such as “Call me now”, “Call me later”, “Schedule a meeting”, and “Leave a message”.

---

##  Features

* Floating animated call button
* Interactive popup widget
* Full-screen dialog with 4 tabs
* Smooth transitions and modern UI
* Built with TailwindCSS and React Icons
* Easy to customize and deploy


##  Tech Stack

* **Frontend:** React 19 + Vite
* **Styling:** TailwindCSS
* **Icons:** react-icons
* **Build Tool:** Vite


##  Project Setup

### 1. Clone Repository

```bash
git clone <url>
cd callui
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open browser at [http://localhost:5173].

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```


##  TailwindCSS Setup

### 1. `index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 2. `tailwind.config.js`

```js
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### 3. `vite.config.js`

Example setup with Tailwind Vite plugin:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```



##  Environment Variables

If you use APIs or need configuration variables, create a `.env` file in your project root:

```
VITE_API_KEY=your_api_key_here
```

>  Only variables starting with `VITE_` will be exposed to the client by Vite.



##  .gitignore

Use `.gitignore` file to keep repo clean:

```


## Deployment Guide

### Option 1: Deploy on **Vercel** 

1. Push your code to GitHub.
2. Go to Vercel.
3. Click **New Project → Import Git Repository**.
4. Build command:

   ```
   npm run build
   ```
5. Output directory:

   ```
   dist
   ```
6. Click **Deploy** — done!


##  Notes

* Keep all components organized inside `/Components` folder.
* Use Tailwind for all styling (no CSS conflicts).
* Use only client-safe environment variables starting with `VITE_`.
* Before deployment, make sure `npm run build` generates the `dist/` folder successfully.



##  Future Enhancements

* Add animations between tabs
* Integrate with backend API for scheduling
* Add validation to forms
* Support dark/light themes



###  Author

**CallUI Widget Project** — Built using React + Vite + TailwindCSS.

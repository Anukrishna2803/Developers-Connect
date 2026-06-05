# DevConnect Pro

DevConnect Pro is a modern, premium networking platform for software engineers to discover talent, showcase portfolios, and connect with peers globally. It features a recruiter-quality UI with dark mode, animations, and robust filtering.

## 🚀 Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS + Custom Glassmorphism
- **Routing:** React Router DOM
- **State Management:** React Context API
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Notifications:** React Hot Toast
- **Data Fetching:** Axios (GitHub API Integration)

## ✨ Key Features

- **Responsive Design:** Mobile-first, fully responsive layouts.
- **Dark/Light Mode:** Seamless toggling with persistence.
- **Developer Directory:** Search and filter developers by language and location.
- **Real GitHub Data:** Integration with the GitHub API for profiles and repositories.
- **Authentication Flow:** Mock login and signup UI with protected routes.
- **User Dashboard:** Analytics and saved developer profiles.
- **Skeletons & Transitions:** Smooth page transitions and loading skeletons.
- **Bookmarking:** Save profiles directly to `localStorage`.

## 📦 Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🌐 Deployment to Vercel

DevConnect Pro is designed to be easily deployed to Vercel.

1. Install the Vercel CLI (optional but recommended):
   ```bash
   npm i -g vercel
   ```

2. From the root of the project, run:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Link to existing project: `N`
   - What's your project's name?: `devconnect-pro` (or your choice)
   - In which directory is your code located?: `./`
   - Want to modify these settings? `N` (Vercel automatically detects Vite).

Alternatively, you can push the repository to GitHub and connect it directly in the Vercel Dashboard for continuous integration.

## 📁 Project Structure
- `src/components`: Reusable UI components (Navbar, Footer, DeveloperCard).
- `src/context`: Global state providers (Auth, Theme, Bookmark).
- `src/pages`: Main application views.
- `src/services`: API fetching logic (`githubApi.js`).
- `src/index.css`: Global tailwind directives and custom base styles.

## 🔒 Notes on API Rate Limits
This application fetches data from the GitHub API. Unauthenticated requests to the GitHub Search and User APIs are subject to strict rate limits. If rate limits are hit, the application gracefully falls back to mock data to maintain a seamless presentation experience.

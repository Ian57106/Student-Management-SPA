# CampusFlow — Student Management SPA

A React Single Page Application built for the academic activity **“State Management, Routing, and Forms in SPAs.”**

## Features
- Account registration, login, logout, and protected routes
- React state management with `useState`, `useEffect`, and Context API (`useContext`)
- Client-side routing with React Router
- Student CRUD (create, read, update, delete)
- Search by student name, ID, or email
- Filter by course, year level, and status
- Validated login, registration, and student forms
- Dashboard statistics and course distribution
- Browser `localStorage` persistence
- Responsive blue-and-white interface

## Requirements
- Node.js 18+ recommended
- npm
- VS Code (recommended)

## Run locally
```bash
npm install
npm run dev
```
Open the local address printed by Vite, normally `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```

## First use
1. Open the application.
2. Select **Create one** on the login page.
3. Register using a name, email, and password of at least six characters.
4. You will be signed in and taken to the dashboard.
5. Open **Students** to add, edit, search, filter, or delete student records.

The app starts with four sample student records. Data is saved in the current browser's localStorage. Clearing browser storage removes the local demo data.

## How the SPA concepts are demonstrated
- **State management:** `src/context/AppContext.jsx` centralizes the users, session, student list, notices, and CRUD actions. React `useState` stores state, `useEffect` synchronizes it to localStorage, and `useContext` makes it available throughout the component tree.
- **Routing:** `src/App.jsx` declares routes using React Router. `ProtectedRoute.jsx` redirects unauthenticated visitors to `/login`. Navigation changes the rendered page without a full browser reload.
- **Forms:** `Auth.jsx` contains login and registration forms. `Students.jsx` contains the add/edit student form and search/filter controls. Form submissions validate values and show feedback.
- **Persistence:** the demo synchronizes users, session, and student records to localStorage so they remain after a refresh in the same browser.

## Important security note
This is an educational, frontend-only demonstration. Passwords are stored in browser localStorage and are **not secure**. Do not use real passwords or sensitive personal data. A production system needs a backend, server-side password hashing, secure sessions, authorization checks, and a database.

## Suggested screenshots for submission
Capture these screens after running the app:
1. Login page
2. Registration page
3. Dashboard with statistics
4. Student directory with search and filters
5. Add student form
6. Edit student form
7. Profile page

## GitHub
Create a new GitHub repository, then from this project folder run:
```bash
git init
git add .
git commit -m "Build Student Management SPA"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Replace the remote URL with your own repository URL.

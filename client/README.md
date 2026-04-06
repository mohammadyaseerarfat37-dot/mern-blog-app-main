# MERN Blog Frontend (Vite + React)

A modern, redesigned frontend for the MERN blog application, built with React and Chakra UI.

## Features
- **Redesigned UI**: Using glassmorphism, modern typography (Syne, Plus Jakarta Sans), and a premium deep-midnight theme.
- **Management Dashboard**: Centralized table-based CRUD operations for all posts.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Vite-Powered**: Fast performance and HMR (Hot Module Replacement).

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    cd client
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the `client` directory and add the following:
    ```env
    VITE_API_ENDPOINT=http://localhost:5000/posts
    ```
    *Note: Ensure the backend server is running and matches this URL.*

3.  **Run the App**:
    ```bash
    npm run start
    ```
    The app will start on `http://localhost:3000` (by default in CRA-based template, or check Vite console).

## Key Features Guide

- **Dashboard**: Use the `/dashboard` route to view, edit, and delete all posts in a centralized interface.
- **Create Post**: Click "Create Post" in the header to launch the intuitive creation modal.
- **Modern Cards**: Enjoy the lifted deck animations and clean metadata display on all post summaries.

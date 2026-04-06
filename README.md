# MERN Stack Blog Application - Redesign 2.0

A modern, high-performance blog application built on the MERN stack (MongoDB, Express, React, Node.js). This version features a complete UI/UX overhaul with a premium "Midnight/Glassmorphism" aesthetic and a centralized Management Dashboard.

<div align="center">
  <img alt="Midnight Theme Hero" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2000" width="100%" />
</div>

## ✨ Key Features & Redesign Highlights
-   **Premium Visual Experience**: Deep-midnight dark mode with glassmorphic elements and vibrant indigo accents.
-   **Management Dashboard**: A centralized route (`/dashboard`) for full CRUD operations in a professional table layout.
-   **Modern Components**: Refactored `AddPost` and `EditPost` forms as integrated Modals for better context retention.
-   **Enhanced Typography**: Sophisticated font pairing with **Syne** (headings) and **Plus Jakarta Sans** (body).
-   **Optimized Performance**: Re-engineered with Vite for lightning-fast loads and HMR development.
-   **Responsive & Accessible**: Fully adaptive across mobile, tablet, and desktop devices.

## 🛠️ Technology Stack
-   **Frontend**: React, Chakra UI, Framer Motion, Redux Toolkit, Lucide Icons, Vite.
-   **Backend**: Node.js, Express, Mongoose.
-   **Database**: MongoDB.
-   **Media**: React-File-Base64 for base64 image encoding.

## 🗂️ Project Structure Overview
-   `/client`: Vite-based React frontend with Chakra UI theming and Redux state management.
-   `/server`: Express-based backend with MongoDB routing and controllers.

---

## 🚀 Setup & Installation Guide

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your local machine.
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster for cloud database hosting.

### 1. Step-by-Step Setup
1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/your-username/mern-blog-redesign.git
    cd mern-blog-redesign
    ```

2.  **Server Setup**:
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory and add:
    ```env
    PORT=5000
    CONNECTION_URL=your_mongodb_atlas_connection_string
    ```

3.  **Client Setup**:
    ```bash
    cd ../client
    npm install
    ```
    Create a `.env` file in the `client` directory and add:
    ```env
    VITE_API_ENDPOINT=http://localhost:5000/posts
    ```

4.  **Run the Application**:
    - **Back-end**: Open a terminal in `/server` and run `npm start`.
    - **Front-end**: Open another terminal in `/client` and run `npm start`.

---

## 📝 Tutorial: How to Manage Your Blog

### How to Create a New Post
1.  Navigate to the Home page or Dashboard.
2.  Click the **"Create Post"** button in the header.
3.  Fill in the Story Title, Subtitle, and your Name (Author).
4.  Choose a category and upload an image (Base64 supported).
5.  Write your content and click **"Create Story"**.

### How to Edit or Delete a Post
-   **Via Dashboard**: Go to `/dashboard`, find your post in the table, and use the **Pencil (Edit)** or **Trash (Delete)** icons.
-   **Via Story View**: Open any story link, and use the professional action buttons at the bottom of the page.

### Retrieving your MongoDB Key
-   Log into your [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) Dashboard.
-   Find your Cluster and click **Connect**.
-   Select **Connect your application**.
-   Copy the connection string and paste it into your `server/.env` file as `CONNECTION_URL`.
-   Replace `<password>` with your database user password.

---

## 📜 License
This project is licensed under the MIT License.

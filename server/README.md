# MERN Blog Backend

This is the backend server for the MERN blog application, built with Node.js, Express, and MongoDB.

## Features
- **RESTful API**: Handles all post-related CRUD operations.
- **MongoDB Integration**: Uses Mongoose for schema-based data modeling.
- **Environment Driven**: Fully configurable via `.env` files.

## Prerequisites
- [Node.js](https://nodejs.org/) (v14+)
- [MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas) or a local MongoDB instance.

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    cd server
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the `server` directory and add the following:
    ```env
    PORT=5000
    CONNECTION_URL=your_mongodb_connection_string
    ```

3.  **Getting your MongoDB Connection String**:
    - Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
    - Click on **Connect** for your cluster.
    - Select **Connect your application**.
    - Copy the connection string (it looks like `mongodb+srv://<username>:<password>@cluster0.xxx.mongodb.net/...`).
    - Replace `<password>` with your actual database user password.

4.  **Run the Server**:
    ```bash
    npm start
    ```
    The server will start on `http://localhost:5000`.

## API Endpoints (`/posts`)

- `GET /posts`: Retrieve all posts.
- `GET /posts/:id`: Retrieve a single post by ID.
- `POST /posts`: Create a new post.
- `PATCH /posts/:id`: Update an existing post.
- `DELETE /posts/:id`: Delete a post.

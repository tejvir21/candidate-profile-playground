# Candidate Profile Platform - Backend

This is the backend for the Candidate Profile Platform, built with Node.js, Express, and MongoDB. It provides a RESTful API to manage candidate profile data.

## 🚀 Features

* **RESTful API**: Exposes endpoints for CRUD (Create, Read, Update, Delete) operations on profiles.
* **Data Storage**: Uses **MongoDB** to store structured profile data, including nested arrays for work and projects.
* **Data Validation**: Ensures data integrity by validating requests against the Mongoose schema.
* **CORS Enabled**: Configured to accept requests from the frontend application.
* **Liveness Check**: A `/health` endpoint to monitor the server's status.

## 🛠️ Installation and Usage

1.  **Navigate to the server directory**:
    ```bash
    cd server
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Create a `.env` file in the root of the `server` directory and add your MongoDB connection string and port.
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    ```
4.  **Start the server**:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:5000`.

## 🌍 API Endpoints

All endpoints are prefixed with `/api/profiles`.

* **`GET /`**: Retrieve a list of all profiles.
* **`GET /:id`**: Retrieve a single profile by its ID.
* **`POST /`**: Create a new profile.
* **`PUT /:id`**: Update an existing profile.
* **`GET /search?q={query}`**: Search profiles by name, email, skills, or project titles.
* **`POST /:id/projects`**: Add a new project to a specific profile.

## 📂 Folder Structure

    /server
        ├── models/
        │   └── Profile.js
        ├── routes/
        │   └── profiles.js
        ├── .env
        ├── server.js
        ├── package.json
        └── ...
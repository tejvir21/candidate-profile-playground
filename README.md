# Candidate Profile Platform

This project is a basic MERN (MongoDB, Express, React, Node.js) stack application designed as a candidate profile database. It allows you to store, manage, and query candidate profiles via a REST API and a minimal React frontend.

## 🎯 Goal

The primary goal is to build a basic full-stack application that stores candidate profile data in a database and exposes it via a small API. The minimal frontend is used to run queries and view the profile data.

## 🚀 Features

- RESTful API: Exposes endpoints for create, read, update, and search profile data.

- Database: Uses MongoDB to store structured profile information, including skills, work experience, and projects.

- Frontend: A simple React application that consumes the API to display profiles and allows for searching and editing.

- Responsive Design: The frontend is styled with CSS and is responsive for both desktop and mobile views.

- Health Check: A /health endpoint is available to check the liveness of the application.

## Tech Stack

- Frontend: React.js
- Backend: Node.js / Express.js
- Database: MongoDB

## 🏗️ Architecture

The application follows a standard client-server architecture with a clear separation of concerns.

- Frontend (Client): A React application located in the /client directory. It is responsible for the user interface, state management, and making API calls to the backend.

- Backend (Server): A Node.js and Express server located in the /server directory. It handles all business logic, including API routing, database connections, and data validation. It communicates with a MongoDB instance.

## Folder Structure

    /candidate-profile-playground
        ├── client/
        │   ├── public/
        │   │   ├── index.html
        │   │   └── ... (static files)
        │   ├── src/
        │   │   ├── components/
        │   │   │   ├── Profile.js
        │   │   │   ├── ProfileForm.js
        │   │   │   ├── ProfileList.js
        │   │   │   ├── ProjectForm.js
        │   │   │   └── Search.js
        │   │   ├── styles/
        │   │   │   ├── ProfileForm.css
        │   │   │   ├── ProfileList.css
        │   │   │   ├── Profile.css
        │   │   │   └── ProjectForm.css
        │   │   ├── App.js
        |   |   ├── App.css
        │   │   ├── index.js
        │   │   └── ... (other files)
        │   ├── package.json
        │   └── .env
        └── server/
            ├── models/
            │   └── Profile.js
            ├── routes/
            │   └── profile.js
            ├── .env
            ├── server.js
            ├── package.json
            └── ... (other server files)

## 🛠️ Setup and Installation

### Prerequisites
- Node.js (v14 or higher)

- MongoDB (local or cloud-based, e.g., MongoDB Atlas)

### Step 1: Backend Setup

1. Navigate to the server directory.

    ```
    cd server
    ```

2. Install the server dependencies.

    ```
    npm install
    ```

3. Create a .env file in the server directory with your MongoDB connection string.

    ```
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    ```

4. Start the backend server.

    ```
    npm start
    ```

#### The server will run on http://localhost:5000.

### Step 2: Frontend Setup

1. Navigate to the client directory.

    ```
    cd client
    ```

2. Install the frontend dependencies.

    ```
    npm install
    ```

3. Create a .env file in the client directory with your MongoDB connection string.

    ```
    REACT_APP_SERVER_URL=http://localhost:5000
    ```

4. Start the backend server.

    ```
    npm start
    ```

#### The React app will open in your browser, typically at http://localhost:3000.

## 🌍 API Endpoints

#### All API endpoints are prefixed with /api/profiles.

- GET /: Retrieves a list of all profiles.

- GET /search?q={query}: Searches for profiles by name, email, skills, or project titles.

- GET /:id: Retrieves a single profile by its ID.

- POST /: Creates a new profile.

- PUT /:id: Updates an existing profile.

- POST /:id/projects: Adds a new project to a specific profile.

## 📝 Schema

#### The MongoDB document schema for a profile is as follows:

    {
        "name": "String",
        "email": "String (unique)",
        "education": "String",
        "skills": ["String"],
        "projects": [
            {
            "title": "String",
            "skills": ["String"],
            "description": "String",
            "links": {
                "github": "String",
                "portfolio": "String"
            }
            }
        ],
        "work": [
            {
            "title": "String",
            "company": "String",
            "description": "String",
            "duration": "String"
            }
        ]
    }

## Contact

#### For questions or feedback, please open an issue or contact [Portfolio](https://tejvir.netlify.app/).

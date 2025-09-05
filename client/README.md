# Candidate Profile Platform - Frontend

This is the frontend of the Candidate Profile Platform, built with React. It provides a user interface to view, search, and manage candidate profiles by interacting with the backend API.

## 🚀 Features

* **Profile View**: Display a detailed view of a selected candidate profile, including personal details, skills, work experience, and projects.
* **Profile Management**: Create new profiles and update existing ones using a dynamic form.
* **Search Functionality**: Filter profiles in real-time by name, email, skills, or project titles.
* **Project Management**: Add new projects to an existing profile.
* **Responsive Design**: The layout adapts to different screen sizes for a consistent user experience on both desktop and mobile devices.

## 🛠️ Installation and Usage

1.  **Navigate to the client directory**:
    ```bash
    cd client
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Create a `.env` file in the root of the `client` directory and add the following line, pointing to your backend server URL.
    ```env
    REACT_APP_SERVER_URL=http://localhost:5000
    ```
4.  **Start the application**:
    ```bash
    npm start
    ```
    The app will open in your browser at `http://localhost:3000`.

## 📂 Folder Structure

    /client
        ├── public/
        │   ├── index.html
        │   └── ...
        ├── src/
        │   ├── components/
        │   │   ├── Profile.js
        │   │   ├── ProfileForm.js
        │   │   ├── ProfileList.js
        │   │   ├── ProjectForm.js
        │   │   └── Search.js
        │   ├── styles/
        │   │   ├── Search.css
        │   │   ├── ProfileForm.css
        │   │   ├── Profile.css
        │   │   ├── ProfileList.css
        │   │   └── ProjectForm.css
        │   ├── App.js
        │   ├── App.css
        │   ├── index.js
        │   └── ...
        ├── package.json
        └── .env



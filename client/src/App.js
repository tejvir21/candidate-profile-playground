// import React from "react";
// import "./App.css";
// import { useState } from "react";
// import ProfileForm from "./components/ProfileForm";
// import ProfileList from "./components/ProfileList";
// import ProjectList from "./components/ProjectList";
// import AddProjectForm from "./components/AddProjectForm";

// function App() {
//   const [showAddProfileForm, setShowAddProfileForm] = useState(false);
//   const [showAddProjectForm, setShowAddProjectForm] = useState(false);

//   return (
//     <div className="app-container">
//       <h1>Candidate Profile Playground</h1>

//       <hr />

//       {showAddProfileForm ? (
//         <ProfileForm setShowAddProfileForm={setShowAddProfileForm} />
//       ) : (
//         <>
//           <h3>Profiles</h3>

//           <button className="option-button" onClick={() => setShowAddProfileForm(!showAddProfileForm)}>
//             {showAddProfileForm ? "Close Profile Form" : "Add New Profile"}
//           </button>
//         </>
//       )}

//       <ProfileList />
//       <hr />

//       {showAddProjectForm ? (
//         <AddProjectForm setShowAddProjectForm={setShowAddProjectForm} />
//       ) : (

//         <>
//         <h3>Projects</h3>
//         <button className="option-button" onClick={() => setShowAddProjectForm(!showAddProjectForm)}>
//           {showAddProjectForm ? "Close Project Form" : "Add New Project"}
//         </button></>
//       )}
//       <ProjectList />
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import axios from "axios";
import ProfileList from "./components/ProfileList";
import ProfileForm from "./components/ProfileForm";
import Search from "./components/Search";
import Profile from "./components/Profile";
import "./App.css";

const API_URL = `${process.env.REACT_APP_SERVER_URL}/api/profiles`;

function App() {
  const [profiles, setProfiles] = useState([]);
  const [currentProfile, setCurrentProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false); // New state variable to toggle edit mode

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async (query = "") => {
    try {
      const response = query
        ? await axios.get(`${API_URL}/search?q=${query}`)
        : await axios.get(API_URL);

      setProfiles(response.data);
    } catch (error) {
      console.error("Error fetching profiles:", error);
    }
  };

  const selectProfile = (profile) => {
    setCurrentProfile(profile);
    setIsEditing(false); // Reset to view mode when a new profile is selected
  };

  const handleSearch = (query) => {
    fetchProfiles(query);
  };

  // New handler to switch to edit mode
  const handleEditClick = () => {
    setIsEditing(true);
  };

  return (
    <div className="App">
      <h1>Candidate Profiles</h1>
      <Search onSearch={handleSearch} />
      <div className="main-content">
        <ProfileList profiles={profiles} onSelectProfile={selectProfile} />
        <div className="profile-detail-container">
          {currentProfile && !isEditing ? (
            // Display Profile details with an edit button
            <Profile profile={currentProfile} onEditClick={handleEditClick} />
          ) : currentProfile && isEditing ? (
            // Display ProfileForm in edit mode
            <ProfileForm
              profileToEdit={currentProfile}
              onProfileUpdated={() => {
                fetchProfiles(); // Refresh data
                setIsEditing(false); // Exit edit mode
              }}
            />
          ) : (
            // Display ProfileForm in create mode
            <ProfileForm onProfileCreated={() => fetchProfiles()} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

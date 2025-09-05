import React from 'react';
import '../styles/ProfileList.css';

function ProfileList({ profiles, onSelectProfile }) {
  return (
    <div className="profile-list">
      {profiles.map(profile => (
        <div 
          key={profile._id} 
          onClick={() => onSelectProfile(profile)}
          className="profile-item"
        >
          <h3>{profile.name}</h3>
          <p>{profile.email}</p>
        </div>
      ))}
    </div>
  );
}

export default ProfileList;
import React, { useState } from 'react';
import ProjectForm from './ProjectForm';
import '../styles/Profile.css';

function Profile({ profile, onEditClick, onProfileUpdated }) {
  const [showAddProject, setShowAddProject] = useState(false);

  if (!profile) {
    return <div>Select a profile to view details.</div>;
  }

  return (
    <div className="profile">
      <button className='edit-btn' onClick={() => onEditClick(true)}>Edit</button>
      <h2>{profile.name}</h2>
      <p><strong>Email:</strong> {profile.email}</p>
      
      {profile.education && (
        <div className="profile-section">
          <h3>Education</h3>
          <p>{profile.education}</p>
        </div>
      )}

      {profile.summary && (
        <div className="profile-section">
          <h3>Professional Summary</h3>
          <p>{profile.summary}</p>
        </div>
      )}

      {profile.skills && profile.skills.length > 0 && (
        <div className="profile-section">
          <h3>Skills</h3>
          <div className="profile-skills">
            {profile.skills.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {profile.work && profile.work.length > 0 && (
        <div className="profile-section">
          <h3>Work Experience</h3>
          {profile.work.map((job, index) => (
            <div key={index} className="work-item">
              <h4>{job.title} at {job.company}</h4>
              <p><strong>Duration:</strong> {job.duration}</p>
              <br />
              <p>{job.description}</p>
            </div>
          ))}
        </div>
      )}

      {profile.projects && profile.projects.length > 0 && (
        <div className="profile-section">
          <h3>Projects</h3>
          {profile.projects.map((project, index) => (
            <div key={index} className="project-item">
              <h4>{project.title}</h4>
              <div className="project-skills">
                <strong>Skills:</strong> {project.skills.map((skill, idx) => (
                  <span key={idx}>{skill}, </span>
                ))}
              </div>
              <br />
              <p>{project.description}</p>
              <br />
              {project.links && (
                <div>
                  {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                  {project.links.portfolio && <a href={project.links.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <button className="add-project-btn" onClick={() => setShowAddProject(!showAddProject)}>
        {showAddProject ? 'Hide Form' : 'Add New Project'}
      </button>

      {showAddProject && (
        <ProjectForm 
          profileId={profile._id} 
          onProjectAdded={() => {
            onProfileUpdated();
            setShowAddProject(false);
          }} 
        />
      )}
    </div>
  );
}

export default Profile;
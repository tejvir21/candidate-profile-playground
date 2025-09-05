import React, { useState } from 'react';
import axios from 'axios';
import '../styles/ProjectForm.css';

const ProjectForm = ({ profileId, onProjectAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [github, setGithub] = useState('');
  const [portfolio, setPortfolio] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newProject = {
      title,
      description,
      skills: skills.split(',').map(s => s.trim()), // Convert comma-separated string to an array
      links: { github, portfolio },
    };

    try {
      await axios.post(
        `${process.env.REACT_APP_SERVER_URL}/api/profiles/${profileId}/projects`,
        newProject
      );
      onProjectAdded();
      setTitle('');
      setDescription('');
      setSkills('');
      setGithub('');
      setPortfolio('');

      alert('Project added successfully!');
    } catch (err) {
      alert('Error adding project: ' + (err.response?.data?.message || err.message));
      console.error('Error adding project:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <h3>Add New Project</h3>
      <label>Project Title:</label>
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <label>Description:</label>
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>
      <label>Skills (comma-separated):</label>
      <input
        type="text"
        placeholder="e.g., React, Node.js, MongoDB"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />
      <label>GitHub Link:</label>
      <input
        type="text"
        placeholder="GitHub Link"
        value={github}
        onChange={(e) => setGithub(e.target.value)}
      />
      <label>Portfolio Link:</label>
      <input
        type="text"
        placeholder="Portfolio Link"
        value={portfolio}
        onChange={(e) => setPortfolio(e.target.value)}
      />
      <button type="submit" className="submit-btn">
        Add Project
      </button>
    </form>
  );
};

export default ProjectForm;
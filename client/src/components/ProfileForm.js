import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/ProfileForm.css";

const ProfileForm = ({ profileToEdit, onEditClick, onProfileCreated, onProfileUpdated }) => {
  // Use state to manage form fields, initialized to empty strings or arrays
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [summary, setSummary] = useState("");
  const [work, setWork] = useState([
    { title: "", company: "", description: "", duration: "" },
  ]);
  const [projects, setProjects] = useState([
    {
      title: "",
      description: "",
      skills: [],
      links: { github: "", portfolio: "" },
    },
  ]);

  // The useEffect hook pre-populates the form when a profile is passed for editing
  useEffect(() => {
    if (profileToEdit) {
      console.log(profileToEdit)
      setName(profileToEdit.name || "");
      setEmail(profileToEdit.email || "");
      setEducation(profileToEdit.education || "");
      setSkills(profileToEdit.skills.join(", ") || "");
      setSummary(profileToEdit.summary || "");
      setWork(
        profileToEdit.work.length > 0
          ? profileToEdit.work
          : [{ title: "", company: "", description: "", duration: "" }]
      );
      setProjects(
        profileToEdit.projects.length > 0
          ? profileToEdit.projects
          : [
              {
                title: "",
                description: "",
                skills: [],
                links: { github: "", portfolio: "" },
              },
            ]
      );
    } else {
      setName("");
      setEmail("");
      setEducation("");
      setSkills("");
      setWork([{ title: "", company: "", description: "", duration: "" }]);
      setProjects([
        {
          title: "",
          description: "",
          skills: [],
          links: { github: "", portfolio: "" },
        },
      ]);
    }
  }, [profileToEdit]);

  const handleWorkChange = (index, event) => {
    const newWork = [...work];
    newWork[index][event.target.name] = event.target.value;
    setWork(newWork);
  };

  const handleProjectChange = (index, event) => {
    const { name, value } = event.target;
    const newProjects = [...projects];

    if (name === "skills") {
      newProjects[index].skills = value.split(",").map((s) => s.trim());
    } else if (name.startsWith("link-")) {
      const linkType = name.replace("link-", "");
      newProjects[index].links[linkType] = value;
    } else {
      newProjects[index][name] = value;
    }
    setProjects(newProjects);
  };

  const addWork = () => {
    setWork([
      ...work,
      { title: "", company: "", description: "", duration: "" },
    ]);
  };

  const addProject = () => {
    setProjects([
      ...projects,
      {
        title: "",
        description: "",
        skills: [],
        links: { github: "", portfolio: "" },
      },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const profileData = {
      name,
      email,
      education,
      summary,
      skills: skills.split(",").map((s) => s.trim()),
      work: work.filter((item) => item.title.trim() !== ""),
      projects: projects.filter((item) => item.title.trim() !== ""),
    };

    try {
      if (profileToEdit) {
        await axios.put(
          `${process.env.REACT_APP_SERVER_URL}/api/profiles/${profileToEdit._id}`,
          profileData
        );
        onProfileUpdated();
      } else {
        await axios.post(
          `${process.env.REACT_APP_SERVER_URL}/api/profiles`,
          profileData
        );
        onProfileCreated();
      }

      // Clear form after submission
      setName("");
      setEmail("");
      setEducation("");
      setSkills("");
      setSummary("");
      setWork([{ title: "", company: "", description: "", duration: "" }]);
      setProjects([
        {
          title: "",
          description: "",
          skills: [],
          links: { github: "", portfolio: "" },
        },
      ]);
      onEditClick(false);

      alert(`Profile ${profileToEdit ? "updated" : "created"} successfully!`);
    } catch (error) {
      console.error("There was an error submitting the profile!", error);
    }
  };

  return (
    <div className="profile-form-container">
      <h3>{profileToEdit ? "Edit Profile" : "Create a New Profile"}</h3>
      <form onSubmit={handleSubmit} className="profile-form">
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Education:</label>
        <input
          type="text"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
        />

        <label>Skills (comma-separated):</label>
        <input
          type="text"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <label>Professional Summary:</label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
        />

        {/* Work Experience Section */}
        <h4>Work Experience</h4>
        {work.map((item, index) => (
          <div key={index} className="form-group">
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={item.title}
              onChange={(e) => handleWorkChange(index, e)}
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={item.company}
              onChange={(e) => handleWorkChange(index, e)}
            />
            <input
              type="text"
              name="duration"
              placeholder="Duration"
              value={item.duration}
              onChange={(e) => handleWorkChange(index, e)}
            />
            <textarea
              name="description"
              placeholder="Description"
              value={item.description}
              onChange={(e) => handleWorkChange(index, e)}
            />
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addWork}>
          Add Another Job
        </button>

        {/* Projects Section */}
        <h4>Projects</h4>
        {projects.map((item, index) => (
          <div key={index} className="form-group">
            <input
              type="text"
              name="title"
              placeholder="Project Title"
              value={item.title}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <label>Skills:</label>
            <input
              type="text"
              name="skills"
              placeholder="Comma-separated skills"
              value={item.skills.join(", ")}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <textarea
              name="description"
              placeholder="Description"
              value={item.description}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <input
              type="text"
              name="link-github"
              placeholder="GitHub Link"
              value={item.links.github}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <input
              type="text"
              name="link-portfolio"
              placeholder="Portfolio Link"
              value={item.links.portfolio}
              onChange={(e) => handleProjectChange(index, e)}
            />
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addProject}>
          Add Another Project
        </button>

        <button type="submit" className="submit-btn">
          {profileToEdit ? "Update Profile" : "Create Profile"}
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;

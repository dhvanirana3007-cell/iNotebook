import React from 'react';

const features = [
  { icon: '📝', title: 'Create Notes', desc: 'Quickly jot down ideas and thoughts anytime.' },
  { icon: '🏷️', title: 'Tag & Organize', desc: 'Categorize notes with custom tags for easy retrieval.' },
  { icon: '✏️', title: 'Edit Anytime', desc: 'Update your notes on the fly with instant saves.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'JWT-based auth keeps your notes safe and private.' },
];

const About = () => (
  <div className="in-page">
    <div className="about-hero">
      <h1>iNotebook</h1>
      <p>A fast, secure, and minimal cloud notebook to capture your ideas wherever you are.</p>
    </div>
    <div className="about-features">
      {features.map((f) => (
        <div className="feature-card" key={f.title}>
          <div className="icon">{f.icon}</div>
          <h4>{f.title}</h4>
          <p>{f.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default About;

import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills">

      <h2>My Skills</h2>

      <div className="skills-container">

        <div className="skill-box">
          <h3>HTML5</h3>
          <p>Responsive web page development.</p>
        </div>

        <div className="skill-box">
          <h3>CSS3</h3>
          <p>Modern layouts, Flexbox and animations.</p>
        </div>

        <div className="skill-box">
          <h3>JavaScript</h3>
          <p>ES6, DOM Manipulation and API integration.</p>
        </div>

        <div className="skill-box">
          <h3>React JS</h3>
          <p>Component-based frontend development.</p>
        </div>

        <div className="skill-box">
          <h3>Git & GitHub</h3>
          <p>Version control and project management.</p>
        </div>

        <div className="skill-box">
          <h3>Python</h3>
          <p>Basic programming and problem solving.</p>
        </div>

      </div>

    </section>
  );
}

export default Skills;
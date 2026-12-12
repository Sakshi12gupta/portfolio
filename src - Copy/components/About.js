import "./About.css";
import sakshiImg from "../img.jpeg";
function About() {
  return (
    <section id="about" className="about">

      <div className="about-image">
        <img src={sakshiImg} alt="Sakshi Gupta" />
      </div>

      <div className="about-content">
        <h2>About Me</h2>

        <h3>I'm Sakshi Gupta</h3>

        <p>
          I am a B.Tech Computer Science student and a passionate React
          Developer. I enjoy building responsive and user-friendly websites
          using HTML, CSS, JavaScript and React.
        </p>

        <p>
          I am continuously improving my skills in Frontend Development and
          learning new technologies to become a Full Stack Developer.
        </p>

        <p>
          <strong>Education:</strong> B.Tech (Computer Science)
        </p>

        <p>
          <strong>Location:</strong> Rajasthan, India
        </p>

      </div>

    </section>
  );
}

export default About;
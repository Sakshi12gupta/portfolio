import "./Hero.css";
import sakshiImg from "../img.jpeg";
function Hero() {
  return (
    <section id="home" 
    className="hero">
      <div className="content">
        <h1>Hello, I'm</h1>
        <h2>Sakshi Gupta</h2>

        <h3>React Developer</h3>

        <p>
          I build responsive websites using React, JavaScript,
          HTML and CSS.
        </p>

        <button>Download Resume</button>
      </div>

      <div className="image">
        <img
        src={sakshiImg}
          alt="Sakshi Gupta"
          
        />
      </div>
    </section>
  );
}

export default Hero;
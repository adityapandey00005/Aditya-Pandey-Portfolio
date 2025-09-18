import styles from './HeroStyles.module.css';
import heroImg from '../../assets/Design uten navn.png';
import sun from '../../assets/sun.svg';
import moon from '../../assets/moon.svg';
import twitterLight from '../../assets/twitter-light.svg';
import twitterDark from '../../assets/twitter-dark.svg';
import githubLight from '../../assets/github-light.svg';
import githubDark from '../../assets/github-dark.svg';
import linkedinLight from '../../assets/linkedin-light.svg';
import linkedinDark from '../../assets/linkedin-dark.svg';
import { useTheme } from '../../common/ThemeContext';
import aditya from '../../assets/aditya.png';

function Hero() {
  const { theme, toggleTheme } = useTheme();

  const themeIcon = theme === 'light' ? sun : moon;
  const twitterIcon = theme === 'light' ? twitterLight : twitterDark;
  const githubIcon = theme === 'light' ? githubLight : githubDark;
  const linkedinIcon = theme === 'light' ? linkedinLight : linkedinDark;

  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img
          src={aditya}
          className={styles.hero}
          alt="Profile picture of Aditya Pandey"
        />
        <img
          className={styles.colorMode}
          src={themeIcon}
          alt="Color mode icon"
          onClick={toggleTheme}
        />
      </div>
      <div className={styles.info}>
        <h1>
          Aditya
          <br />
          Pandey
        </h1>
        <h2>Frontend Developer</h2>
        <span>
           <a href="https://github.com/adityapandey00005" target="_blank">
            <img src={githubIcon} alt="Github icon" />
          </a>
          <a href="https://www.linkedin.com/in/aditya-pandey-50982b2b7" target="_blank">
            <img src={linkedinIcon} alt="Linkedin icon" />
          </a>
           <a href="https://twitter.com/" target="_blank">
            <img src={twitterIcon} alt="Twitter icon" />
          </a>
        </span>
        <p className={styles.description}>
          Seeking a Frontend Developer role where I can apply my knowledge of modern web technologies like HTML, CSS, JavaScript,
           and React.js to create engaging user experiences and contribute to the growth of the organization.
        </p>
       <a href="https://drive.google.com/file/d/1WsHd_LixktsVPLBX6uL6gA6sgvWgop8X/view?usp=drivesdk" download>
  <button className="hover">Resume</button>
</a>

      </div>
    </section>
  );
}

export default Hero;

import styles from './ProjectsStyles.module.css';
import ProjectCard from '../../common/ProjectCard';
import food from '../../assets/food.png';
import ecommerce from '../../assets/ecommerce.png';
import gemini from '../../assets/gemini.png';
import gocart from '../../assets/gocart.png';

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={food}
          link="https://food-delivery-website-kd4o.onrender.com/"
          h3="Food-Delivery-website"
                 />
        <ProjectCard
          src={ecommerce}
          link="https://github.com/adityapandey00005/E-commerce-project.git"
          h3="E-commerce"
        
        />
        <ProjectCard
          src={gemini}
          link="https://gemini-react-clone-byxr.onrender.com/"
          h3="Gemini-clone"
         
        />
        <ProjectCard
          src={gocart}
          link="https://gcart-next-js.onrender.com/"
          h3="Go-cart"
        />
      </div>
    </section>
  );
}

export default Projects;

import Layout from "../components/Layout";

const Projects = () => {
  return (
    <Layout>
      <h2>Projects</h2>
      <input placeholder="Project Title" />
      <br /><br />
      <textarea placeholder="Project Description"></textarea>
      <br /><br />
      <button>Add Project</button>
    </Layout>
  );
};

export default Projects;

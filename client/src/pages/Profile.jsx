import Layout from "../components/Layout";

const Profile = () => {
  return (
    <Layout>
      <h2>Profile</h2>
      <input placeholder="Your Name" />
      <br /><br />
      <input placeholder="Email" />
      <br /><br />
      <button>Save</button>
    </Layout>
  );
};

export default Profile;

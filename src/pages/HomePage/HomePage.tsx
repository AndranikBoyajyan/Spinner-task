import Menu from "../../features/Menu";
import Content from "../../widgets/Content";
import Footer from "../../features/Footer";

import styles from "./HomePage.module.css";

const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <Menu />
      <Content />
      <Footer />
    </div>
  );
};

export default HomePage;

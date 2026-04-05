import Title from "../../entities/Title";
import Actions from "../../features/Actions";
import Fortuna from "../../features/Fortuna";
import TellAboutHero from "../../features/TellAboutHero";

import styles from "./Content.module.css";

const Content = () => {
  return (
    <div className={styles.contentWrapper}>
      <Title />
      <div className={styles.content}>
        <Fortuna />
        <TellAboutHero />
      </div>
      <Actions />
    </div>
  );
};

export default Content;

import cn from "classnames";
import styles from "./Title.module.css";

const Title = () => {
  return (
    <div className={cn(styles.titleContainer, "kelly-slab-regular")}>
      <h1 className={styles.title}>Аккаунт</h1>
      <div className={styles.subtitleContainer}>
        <h2 className={styles.subtitle}>Квесты</h2>
        <img src="/pngs/remove.png" alt="remove" />
      </div>
    </div>
  );
};

export default Title;

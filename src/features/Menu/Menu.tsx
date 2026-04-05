import cn from "classnames";
import Button from "../../shared/Button";
import styles from "./Menu.module.css";

const Menu = () => {
  return (
    <div className={cn(styles.menu, "kelly-slab-regular")}>
      <img src="/pngs/logo.png" alt="logo" />
      <span className={styles.hovered}>FAQ</span>
      <span className={styles.hovered}>Тарифы</span>
      <Button content="Скачать" bgcolor="#FF0633" color="#FDFDFD" />
      <span className={styles.hovered}>Блог</span>
      <Button
        content="Аккаунт"
        bgcolor="#1E2025"
        color="#FDFDFD"
        borderColor="#FDFDFD"
      />
      <div className={styles.language}>
        <span className={styles.hovered}>РУ</span>
        <img className={styles.hovered} src="/pngs/arrow.png" alt="logo" />
      </div>
    </div>
  );
};

export default Menu;

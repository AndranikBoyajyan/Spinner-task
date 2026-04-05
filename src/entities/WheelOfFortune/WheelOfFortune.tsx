import cn from "classnames";

import styles from "./WheelOfFortune.module.css";

const WheelOfFortune = () => {
  return (
    <div className={styles.wheelOfFortune}>
      <div className={styles.titleContainer}>
        <h3 className={cn(styles.title, "alumni-sans-semibold")}>
          Колесо Фортуны
        </h3>
        <span className={cn(styles.description, "alumni-sans-regular")}>
          Испытайте удачу раз в день выигрывайте бонусы для VPN!
        </span>
      </div>
      <img src="/pngs/wheel.png" alt="wheel" />
    </div>
  );
};

export default WheelOfFortune;

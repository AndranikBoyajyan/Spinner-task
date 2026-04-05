import cn from "classnames";

import styles from "./TellAboutHero.module.css";
import Button from "../../shared/Button";

const TellAboutHero = () => {
  return (
    <div className={styles.tellAboutHero}>
      <span className={cn(styles.available, "alumni-sans-regular")}>
        Доступен
      </span>
      <h3 className={cn(styles.title, "alumni-sans-semibold")}>
        Расскажи о Hiro
      </h3>
      <div className={styles.descriptionContainer}>
        <span className={cn(styles.description, "alumni-sans-regular")}>
          Просто напиши пост/статью о нас в крупном канале или на своей странице
          в соцсетях со ссылкой на нас.
        </span>
        <span className={cn(styles.description, "alumni-sans-regular")}>
          Пришли ссылку на пост/статью — и мы начислим тебе от 15 до 90 дней VPN
          бесплатно!
        </span>
        <span className={cn(styles.description, "alumni-sans-regular")}>
          Чем больше охват, тем длиннее подарок!
        </span>
      </div>
      <Button
        content="Отправить ссылки"
        bgcolor="#FF0633"
        color="#FDFDFD"
        font="alumni-sans-semibold"
      />
    </div>
  );
};

export default TellAboutHero;

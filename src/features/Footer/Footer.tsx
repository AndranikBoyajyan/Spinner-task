import cn from "classnames";
import styles from "./Footer.module.css";
import Button from "../../shared/Button";

const Footer = () => {
  return (
    <div className={cn(styles.footerContainer, "kelly-slab-regular")}>
      <div className={styles.footer}>
        <div className={styles.column}>
          <img src="/pngs/logo.png" alt="logo" />
          <p>FAQ</p>
          <p>Тарифы</p>
          <p>Блог</p>
          <p>Роутеры</p>
          <p>Партнёрам</p>
          <p>Аккаунт</p>
        </div>
        <div className={styles.column}>
          <span className="alumni-sans-semibold">Скачать</span>
          <p>IOS</p>
          <p>Android</p>
          <p>Android TV</p>
          <p>Windows</p>
          <p>Mac Os</p>
          <p>Linux</p>
        </div>
        <div className={styles.column}>
          <span className="alumni-sans-semibold">Способы оплаты</span>
          <p>СБП</p>
          <p>Sberpay</p>
          <p>Tinkoff Pay</p>
          <p>Банковская карта</p>
          <p>Криптовалюта</p>
        </div>
        <div className={styles.column}>
          <span className="alumni-sans-semibold">поддержка 24/7</span>
          <Button
            content="Telegram"
            bgcolor="#FDFDFD"
            color="#1E2025"
            icon="/pngs/telegram.png"
          />
          <p>Публичная оферта</p>
          <p>Пользовательское соглашение</p>
        </div>
      </div>
      <div className={styles.divider}></div>
      <span>© 2025 Wolle Development Limited. Все права защищены.</span>
    </div>
  );
};

export default Footer;

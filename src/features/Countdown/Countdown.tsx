import { useEffect, useState } from "react";
import styles from "./Countdown.module.css";

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600)
    .toString()
    .padStart(2, "0")
    .split("");
  const minutes = Math.floor((timeLeft % 3600) / 60)
    .toString()
    .padStart(2, "0")
    .split("");
  const seconds = (timeLeft % 60).toString().padStart(2, "0").split("");

  return (
    <div className={styles.countdown}>
      <div className={styles.cellsWithName}>
        <div className={styles.cells}>
          {hours.map((digit, i) => (
            <div key={`h${i}-${digit}`} className={styles.cell}>
              {digit}
            </div>
          ))}
        </div>
        <span>Часы</span>
      </div>
      <div className={styles.separator}>:</div>

      <div className={styles.cellsWithName}>
        <div className={styles.cells}>
          {minutes.map((digit, i) => (
            <div key={`m${i}-${digit}`} className={styles.cell}>
              {digit}
            </div>
          ))}
        </div>
        <span>Минуты</span>
      </div>
      <div className={styles.separator}>:</div>

      <div className={styles.cellsWithName}>
        <div className={styles.cells}>
          {seconds.map((digit, i) => (
            <div key={`s${i}-${digit}`} className={styles.cell}>
              {digit}
            </div>
          ))}
        </div>
        <span>Секунды</span>
      </div>
    </div>
  );
};

export default Countdown;

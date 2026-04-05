import cn from "classnames";

import styles from "./SevenDaysChallenge.module.css";
import type { FC } from "react";

interface SevenDaysChallengeProps {
  isWined: boolean;
}

const SevenDaysChallenge: FC<SevenDaysChallengeProps> = ({ isWined }) => {
  return (
    <div
      className={cn(styles.sevenDaysChallenge, {
        [styles.isWined]: isWined,
      })}
    >
      <span className="alumni-sans-regular">
        Крути колесо 7 дней подряд без пропусков и получи на 7-й день
        гарантированный 1 день подписки!
      </span>
      <div className={cn(styles.days, "alumni-sans-semibold")}>
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
        <span>6</span>
        <img src="../../../src/assets/seven.svg" alt="seven" />
      </div>
    </div>
  );
};

export default SevenDaysChallenge;

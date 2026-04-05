import type { FC } from "react";
import cn from "classnames";
import type { FortunaItem } from "../../types/fortunaItemsType";
import Button from "../../shared/Button";

import styles from "./Congratulations.module.css";

interface CongratulationsProps {
  winnerGift: FortunaItem | null;
  handleShowCountdown: () => void;
}

const Congratulations: FC<CongratulationsProps> = ({
  winnerGift,
  handleShowCountdown,
}) => {
  if (!winnerGift) return null;
  const { giftName, header, imgSrc } = winnerGift;

  const isWon = giftName !== "завтра";

  return (
    <div className={cn(styles.congratulations, "alumni-sans-semibold")}>
      {isWon ? (
        <h2 className={styles.title}>Поздравляем! Вы выиграли</h2>
      ) : (
        <h2 className={styles.title}>В другой раз повезёт!</h2>
      )}
      <div className={styles.gift}>
        <span>{header}</span>
        <img src={imgSrc} alt="gift" />
        <span className="kelly-slab-regular">{giftName}</span>
      </div>
      {isWon && <span>Они уже добавлены к вашей подписке</span>}
      <Button
        content="Продолжить"
        bgcolor="#FF0633"
        color="#FDFDFD"
        onClick={handleShowCountdown}
      />
    </div>
  );
};

export default Congratulations;

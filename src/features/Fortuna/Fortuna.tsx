import { useState } from "react";
import cn from "classnames";
import SevenDaysChallenge from "../../entities/SevenDaysChallenge";
import WheelOfFortune from "../../entities/WheelOfFortune";
import FortunaRoll from "../FortunaRoll/FortunaRoll";
import Countdown from "../Countdown";
import Popup from "reactjs-popup";
import Congratulations from "../Congratulations";
import type { FortunaItem } from "../../types/fortunaItemsType";
import { MEDIA_TABLET_SMALL } from "../../constants/windowSizes";

import styles from "./Fortuna.module.css";
import { useWindowSize } from "../../hooks/useWindowSize";

const Fortuna = () => {
  const [isWined, setIsWined] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [winnerIndexState, setWinnerIndexState] = useState<number | null>(null);
  const [winnerGift, setWinnerGift] = useState<FortunaItem | null>(null);

  const { width } = useWindowSize();

  const isMobile = width < MEDIA_TABLET_SMALL;

  const handleSetWin = (isWinedGift: boolean) => {
    setIsWined(isWinedGift);
  };

  const handleSetWinnerIndex = (index: number | null) => {
    setWinnerIndexState(index);
  };

  const handleSetWinnerGift = (gift: FortunaItem) => {
    setWinnerGift(gift);
  };

  const handleShowCountdown = () => {
    setIsWined(false);
    setShowCountdown(true);
  };

  return (
    <div
      className={cn(styles.fortuna, {
        [styles.isWined]: isWined,
      })}
    >
      <WheelOfFortune />
      <Popup
        className={styles.popup}
        open={isWined}
        onClose={() => setIsWined(false)}
        modal
        contentStyle={{
          width: isMobile ? "80%" : "20%",
          padding: isMobile ? "8px" : "20px",
          borderRadius: "10px",
          background: "#1E4012",
          textAlign: "center",
        }}
      >
        <Congratulations
          winnerGift={winnerGift}
          handleShowCountdown={handleShowCountdown}
        />
      </Popup>
      {!showCountdown && (
        <FortunaRoll
          winnerIndexState={winnerIndexState}
          handleSetWinnerIndex={handleSetWinnerIndex}
          handleSetWin={handleSetWin}
          handleSetWinnerGift={handleSetWinnerGift}
        />
      )}
      {showCountdown && <Countdown />}
      <SevenDaysChallenge isWined={isWined} />
    </div>
  );
};

export default Fortuna;

import { actions } from "../../constants/actions";
import ActionCard from "../../entities/ActionCard";

import styles from "./Actions.module.css";

const Actions = () => {
  return (
    <div className={styles.actions}>
      {actions.map((action) => (
        <ActionCard key={action.name} {...action} />
      ))}
    </div>
  );
};

export default Actions;

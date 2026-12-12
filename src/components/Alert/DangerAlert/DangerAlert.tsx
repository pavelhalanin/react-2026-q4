import type { ReactNode } from 'react';
import styles from './DangerAlert.module.css';

interface DangerAlertDto {
  children: ReactNode;
}

export const DangerAlert = (props: DangerAlertDto): ReactNode => {
  return <div className={styles.danger_alert}>{props.children}</div>;
};

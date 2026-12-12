import type { ReactNode } from 'react';
import styles from './InfoAlert.module.css';

interface InfoAlertDto {
  children: ReactNode;
}

export const InfoAlert = (props: InfoAlertDto): ReactNode => {
  return <div className={styles.info_alert}>{props.children}</div>;
};

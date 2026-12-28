import type { FC, PropsWithChildren } from 'react';
import styles from '@/components/alert/info-alert/info-alert.module.css';

export const InfoAlert: FC<PropsWithChildren> = ({ children }) => {
  return <div className={styles.info_alert}>{children}</div>;
};

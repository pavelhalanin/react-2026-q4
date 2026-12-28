import type { FC, PropsWithChildren } from 'react';
import styles from '@/components/alert/danger-alert/danger-alert.module.css';

export const DangerAlert: FC<PropsWithChildren> = ({ children }) => {
  return <div className={styles.danger_alert}>{children}</div>;
};

import { FC, HTMLAttributes } from 'react';

import styles from './styles.module.css';

export const DotLoader: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  return (
    <div className={styles.loader} {...props}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
};

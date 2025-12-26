/* ================================
      Join Schedule Module
   ================================ */
import React from 'react';
import styles from './style.module.css';

const participants = (items: any) => {
  const data =
    items &&
    !!items.participantList.length &&
    // eslint-disable-next-line react/jsx-key
    items.participantList.map((number: any) => {
      return <li key={number.displayName}>{number.displayName}</li>;
    });
  return (
    <div className={styles.participants}>
      <ul>
        <p>{data}</p>
      </ul>
    </div>
  );
};
export default participants;

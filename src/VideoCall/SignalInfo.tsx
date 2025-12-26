/* ================================
      Signal info for
   ================================ */
import React, { useState } from 'react';
import styles from './style.module.css';

const Signal = (props: any) => {
  const { upload, download } = props;
  const [showmore, setShowmore] = useState(false);
  return (
    <div className={styles.wait_singal_info}>
      <div>
        {!showmore ? (
          <h3 onClick={() => setShowmore(!showmore)}>show more</h3>
        ) : (
          <h3 onClick={() => setShowmore(!showmore)}>show less</h3>
        )}
      </div>
      {showmore ? (
        <div className={styles.wait_showmore_info}>
          <p className={styles.heading_text}>Upload Speed</p>
          <p>{upload.mbps} mbps</p>
          <p>{upload.kbps} kbps</p>
          <p>{upload.bps} bps</p>

          <p className={styles.heading_text}>Download Speed</p>
          <p>{download.mbps} mbps</p>
          <p>{upload.mbps} mbps</p>
          <p>{upload.mbps} bps</p>
        </div>
      ) : (
        <div className={styles.wait_showmore_info}>
          <p className={styles.heading_text}>Upload Speed</p>
          <p>{upload.mbps} mbps</p>
          <p className={styles.heading_text}>Download Speed</p>
          <p>{download.mbps} mbps</p>
        </div>
      )}
    </div>
  );
};
export default Signal;

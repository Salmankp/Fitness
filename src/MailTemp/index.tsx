import React from 'react';
import { Link } from 'react-router-dom';
import styles from './style.module.css';
import logo from '../images/logo.png';

const MailTemp = () => {
  return (
    <div className={styles.mail_wrapper}>
      <div className={styles.header}>
        <h1>Examplary Mail Template</h1>
        <h3>johar town sunflower society office address</h3>
      </div>
      <div className={styles.info}>
        <p>Email</p>
        <p>Date</p>
        <br />
        <p>Dear Miranda</p>
      </div>
      <div className={styles.mail_body}>
        <p>
          Sed ut perspiciatis, unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt, explicabo. Nemo enim ipsam voluptatem, quia voluptas sit,
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
          eos,
          <br />
          qui ratione voluptatem sequi nesciunt, neque porro quisquam est, qui
          dolorem ipsum, quia dolor sit amet consectetur adipisci[ng] velit, sed
          quia non numquam [do] eius modi tempora inci[di]dunt, ut labore et
          dolore magnam aliquam quaerat voluptatem
        </p>
      </div>
      <div className={styles.regards}>
        <p>Sincere Regards,</p>
        <p>Your Name</p>
        <p>Your Signature</p>
      </div>
      <div className={styles.footer}>
        <Link to="/">
          <img className={styles.footer_img} src={logo}></img>
        </Link>
      </div>
    </div>
  );
};
export default MailTemp;

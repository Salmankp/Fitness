/* ================================
      Thank you Component
   ================================ */
import React from 'react';
import '../App.global.css';
import { useHistory } from 'react-router-dom';
import Header from '../Header/index';
import Logo from '../images/logo.png';
import Footer from '../Footer/index';
import styles from './style.module.css';
import Chat from '../Chat';

const ThankYouComponent = () => {
  const history = useHistory();
  const review = () => {
    return history.push('/review-consultant');
  };

  return (
    <>
      <div>
        <div className="wrapper">
          <Header />
          <div className={styles.thank_Wrap}>
            <div className={styles.thanklogoWrap}>
              <img src={Logo}></img>
            </div>
            <div className={styles.thankinnerBody}>
              <h1>Thank You!</h1>
              <div className={styles.thank_button_wrap}>
                <button
                  style={{ marginTop: '25px', height: '35px' }}
                  onClick={review}
                >
                  Done
                </button>
              </div>
            </div>
          </div>

          <Chat />
          <Footer />
        </div>
      </div>
    </>
  );
};
export default ThankYouComponent;

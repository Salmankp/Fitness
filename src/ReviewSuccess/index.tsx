/* =========================================
       Review Success Component
   ========================================= */
import React from 'react';
import { Rating } from 'react-simple-star-rating';
import { useHistory } from 'react-router-dom';

import Header from '../Header';
import '../App.global.css';
import Footer from '../Footer';
import Chat from '../Chat';
import style from './style.module.css';
import Logo from '../images/logo.png';
import CheckImg from '../images/check circle.svg';

const ReviewSuccess = () => {
  const history = useHistory();
  const handleClose = () => {
    return history.push('/payment-success');
  };
  return (
    <div>
      <div className="wrapper">
        <Header />

        <div className={style.main}>
          <div className={style.headingImg}>
            <img src={Logo} alt="logo"></img>
          </div>
          <div className={style.body}>
            <div className={style.checkImg}>
              <img src={CheckImg}></img>
            </div>
            <div className={style.rating}>
              <Rating
                onClick={() => {}}
                size={25}
                fillColor="#EF571B"
                ratingValue={3}
                emptyColor="#ffffff"
              />
            </div>
            <div className={style.successMsg}>Review Successfully</div>
            <div className={style.btnWrap}>
              <button onClick={handleClose}>Done</button>
            </div>
          </div>
        </div>

        <Chat />
        <Footer />
      </div>
    </div>
  );
};
export default ReviewSuccess;

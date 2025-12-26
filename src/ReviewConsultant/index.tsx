/* ================================
      Reset Password Component
   ================================ */
import React, { useState } from 'react';
import { TextField } from '@material-ui/core';
import { useHistory } from 'react-router';
import { Rating } from 'react-simple-star-rating';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../Header';
import '../App.global.css';
import Footer from '../Footer';
import Chat from '../Chat';
import style from './style.module.css';
import Logo from '../images/logo.png';
import Consultant from '../images/Review.png';
import { unsetMeeting } from '../actions';
import SnackbarComponent from '../utils/Snackbar';
import Constants from '../utils/Constant';

const ReviewConsultant = () => {
  const history = useHistory();
  const [tip, setTip] = useState(0);
  const [review, setReview] = useState(0);
  const [comment, setComment] = useState('');
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    type: '',
    msg: '',
  });
  const dispatch = useDispatch();
  const meeting = useSelector((state: any) => state.meeting);

  const notNow = () => {
    history.push('/join-meeting');
  };

  //  *******Submit Form Method for Review Consultant***********

  const handleRating = (rate: number) => {
    setReview(rate);
  };

  const param = {
    appointment_code: meeting.data?.appointment_code,
    trainerID: meeting.data?.uniquekey,
    points: review,
    description: comment,
  };

  const token = localStorage.getItem('token');
  const options = {
    headers: {
      'X-Auth-Token': token,
      'content-type': 'application/json',
    },
  };
  const url = `${Constants.APP_API_URL}add-review`;
  const submitForm = () => {
    axios
      .post(url, param, options)
      .then(() => {
        setSnackbar({
          ...snackbar,
          isOpen: true,
          type: 'success',
          msg: 'Review added Successfully!!',
        });
        history.push('/review-success');
        dispatch(unsetMeeting());
        return true;
      })
      .catch((error) => {
        console.log('error', error.response);
        if (error.response.data.ResponseCode === '0') {
          setSnackbar({
            ...snackbar,
            isOpen: true,
            type: 'error',
            msg: error.response.data.ResponseText,
          });
        } else {
          setSnackbar({
            ...snackbar,
            isOpen: true,
            type: 'error',
            msg: error.response.data.message,
          });
        }
      });
  };
  return (
    <div>
      <SnackbarComponent snackbar={snackbar} setSnackbar={setSnackbar} />

      <div className="wrapper">
        <Header />

        <div className={style.ReviewWrap}>
          <div className={style.headingImg}>
            <img src={Logo} alt=""></img>
          </div>
          <div className={style.body}>
            <div className={style.ImageWrap}>
              <img
                src={
                  meeting.data.user_type === 'M'
                    ? meeting.data.trainer_profile
                    : Consultant
                }
                alt="review"
              ></img>
            </div>
            <div className={style.consultantName}>
              {meeting.data.user_type === 'M' ? meeting.data.trainer_name : ''}
            </div>
            <div className={style.text}>Review Your Consultant</div>
            <div className={style.stars}>
              <Rating
                onClick={handleRating}
                size={25}
                fillColor="#EF571B"
                ratingValue={review}
                emptyColor="#ffffff"
              />
            </div>
            <TextField
              className={style.inputfiled}
              variant={'outlined'}
              size={'small'}
              type="text"
              placeholder="Additional comments..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></TextField>
            <div className={style.tiptext}>Add a tip for sam</div>
            <div className={style.tipwrap}>
              <div
                className={tip === 1 ? style.Atips : style.tips}
                onClick={() => setTip(1)}
              >
                1$
              </div>
              <div
                className={tip === 3 ? style.Atips : style.tips}
                onClick={() => setTip(3)}
              >
                3$
              </div>
              <div
                className={tip === 5 ? style.Atips : style.tips}
                onClick={() => setTip(5)}
              >
                5$
              </div>
            </div>
            <TextField
              className={style.inputfiled2}
              variant={'outlined'}
              size={'small'}
              type="text"
              placeholder="Enter your amount"
            ></TextField>
            <div className={style.btnWrap}>
              <button className={style.Notnowbtn} onClick={notNow}>
                Not now
              </button>
              <button className={style.submitbtn} onClick={submitForm}>
                Submit
              </button>
            </div>
          </div>
        </div>

        <Chat />
        <Footer />
      </div>
    </div>
  );
};
export default ReviewConsultant;

/* ================================
      Video call Module
   ================================ */
import React, { useEffect, useState } from 'react';
import Iframe from 'react-iframe';
import { useHistory, Redirect } from 'react-router-dom';
import { ipcRenderer } from 'electron';
import { useSelector } from 'react-redux';
import Modal from '@material-ui/core/Modal';
import CheckInternetConnected from 'check-internet-connected';
import style from './style.module.css';
import { calculateTimeLeft2 } from '../utils/CommonUtils';
import Constants from '../utils/Constant';
import warning from '../images/warning.svg';

const VideoCall = () => {
  const [modalcheck, setModalCheck] = useState(false);
  const meeting = useSelector((state: any) => state.meeting);
  const q = meeting.data?.appointment_code;
  const token = localStorage.getItem('token');
  const initialMinute = 30;
  const startCallTime = new Date(
    `${meeting.data.utc_start_date} ${meeting.data.utc_start_time} UTC`
  );

  //  *******Popup for check internet connectivity***********

  const modalClose = () => {
    setModalCheck(false);
  };
  const endCallTime = new Date(startCallTime.getTime() + initialMinute * 60000);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft2(endCallTime));
  const [lastMinute, setLastMinute] = useState(false);
  const [userData, setUserData] = useState(false);
  const history = useHistory();
  ipcRenderer.on('mainLog', (event, data) => {
    history.push('/thank-you');
  });
  const checkInternetCon = () => {
    if (CheckInternetConnected) {
      CheckInternetConnected()
        .then(() => {
          setUserData(true);
          setModalCheck(false);
          return true;
        })
        .catch(() => {
          setModalCheck(true);
          setUserData(false);
        });
    }
  };
  const body = (
    <div className={style.modal_style}>
      <div className={style.warning_div}>
        <img src={warning} />
      </div>
      <div className={style.modaltext}>
        <p>
          it seems like we are unable to connect. please check your connection
        </p>
        <p>and try again</p>
      </div>
      <div className={style.modalbutton}>
        <button onClick={() => checkInternetCon()}>Try again</button>
      </div>
      <div className={style.modalback}>
        <h3 onClick={() => setModalCheck(false)}> {'<'} Back </h3>
      </div>
    </div>
  );
  //  *******Counter for checking remaing time***********

  const checkConditionsOnRemainingTime = (remainingTime: any = {}) => {
    if (Object.keys(remainingTime).length) {
      if (remainingTime.seconds === 0) {
        if (remainingTime.minutes === 0) {
          setLastMinute(true);
        }
      }
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (CheckInternetConnected) {
        CheckInternetConnected()
          .then(() => {
            setUserData(true);
            setModalCheck(false);
            console.log('connected');
            return true;
          })
          .catch(() => {
            setModalCheck(true);
            setUserData(false);
          });
      }
      const remainingTime = calculateTimeLeft2(endCallTime);
      checkConditionsOnRemainingTime(remainingTime);

      setTimeLeft(remainingTime);
    }, 1000);

    // Clear timeout if the component is unmounted
    return () => clearTimeout(timer);
  });
  const loggedUserType: any = sessionStorage.getItem('user_type');
  const type: string = loggedUserType === 'T' ? 'trainer' : 'member';
  const url = `${Constants.JITSI_SERVER_URL}?q=ACD-540755&view=${type}&token=${token}`;

  return (
    <div>
      {timeLeft.minutes === 0 && timeLeft.seconds === 0 && lastMinute ? (
        <Redirect to="/thank-you" />
      ) : userData ? (
        <Iframe
          url={url}
          width="100%"
          height="700px"
          id="myId"
          position="relative"
          className={style.iframHeight}
          allow="camera;microphone"
        />
      ) : (
        ''
      )}

      <Modal open={modalcheck} onClose={modalClose}>
        {body}
      </Modal>
    </div>
  );
};
export default VideoCall;

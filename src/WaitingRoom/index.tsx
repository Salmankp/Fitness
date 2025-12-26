/* =========================================
      Waiting RoomComponent
   ========================================= */
/* eslint-disable @typescript-eslint/no-shadow */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import React, { useState, useEffect, useRef } from 'react';
import { Redirect, useHistory } from 'react-router-dom';
import Modal from '@material-ui/core/Modal';
import Button from '@material-ui/core/Button';
import Popper from '@material-ui/core/Popper';
import Fade from '@material-ui/core/Fade';
import ReactPlayer from 'react-player';
import { useSelector, useDispatch } from 'react-redux';
// import systemPreferences from 'electron';
import NetworkSpeed from 'network-speed'; // ES6
import axios from 'axios';
import Signal from '../VideoCall/SignalInfo';
import styles from './style.module.css';
import Logo from '../images/logo.png';
import cc from '../images/cc.svg';
import info from '../images/info.svg';
import message from '../images/message.svg';
import timer from '../images/timer.svg';
import micoff from '../images/microphone.svg';
import videooff from '../images/video-off.svg';
import yoga from '../images/yoga.jpg';
import signals from '../images/signal.svg';
import hangup from '../images/hangup.svg';
import Constants from '../utils/Constant';
import { calculateTimeLeft2 } from '../utils/CommonUtils';
// const getLocation = require('electron-get-location');

const WaitingRoom = () => {
  const testNetworkSpeed = new NetworkSpeed();
  const [anchorEl, setAnchorEl] = useState(null);
  const [counter, setCounter] = useState(5);
  const [check, setCheck] = useState(true);
  const [check2, setCheck2] = useState(true);
  const [checkMic, setCheckMic] = useState(true);
  const video = useRef<HTMLVideoElement>();
  const playVideo = () => {
    video.current && video.current.play();
  };
  const meeting = useSelector((state: any) => state.meeting);

  const remainTime = useSelector((state: any) => state.remainTime);
  const initialMinute = remainTime.data ? remainTime.data : 0;
  const initialSeconds = 0;
  const [minutes, setMinutes] = useState(initialMinute);
  const [seconds, setSeconds] = useState(initialSeconds);
  const [lastMinute, setLastMinute] = useState(false);
  const [healthIssue, setHealthIssue] = useState('');
  const [signalinfo, setSignalinfo] = useState(false);
  const [downloadSp, setDownloadSp] = useState([]);
  const [uploadSp, setUploadSp] = useState([]);
  const open = Boolean(anchorEl);
  const id = open ? 'transitions-popper' : undefined;
  let uploadSpeed: any = '';
  let downloadSpeed: any = '';
  const dispatch = useDispatch();

  const getNetworkDownloadSpeed = async () => {
    const baseUrl = 'https://eu.httpbin.org/stream-bytes/500000';
    const fileSizeInBytes = 500000;
    downloadSpeed = await testNetworkSpeed.checkDownloadSpeed(
      baseUrl,
      fileSizeInBytes
    );
    setDownloadSp(downloadSpeed);
  };
  const getNetworkUploadSpeed = async () => {
    const options = {
      hostname: 'www.google.com',
      port: 80,
      path: '/catchers/544b09b4599c1d0200000289',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    };
    const fileSizeInBytes = 2000000;
    uploadSpeed = await testNetworkSpeed.checkUploadSpeed(
      options,
      fileSizeInBytes
    );
    setUploadSp(uploadSpeed);
  };
  const handleChange = () => {
    setCheck(false);
    setCounter(60);
  };
  useEffect(() => {
    handleChange();
    getNetworkUploadSpeed();
    getNetworkDownloadSpeed();
    const data: any = sessionStorage.getItem('user');
    const userData = JSON.parse(data);
    const url = `${Constants.APP_API_URL}get-member-health`;
    const dataObj = {
      uniquekey: userData.uniquekey,
    };
    axios
      .post(url, dataObj)
      .then((response) => {
        console.log('res', response);
        setHealthIssue(response.data.data.healthIssue);
        return true;
      })
      .catch((err) => {});
  }, []);

  const handleChangeCamera = () => {
    setCheck(true);
    setCheck2(false);
    setCounter(60);
  };

  const handleChange2 = () => {
    setCheck2(true);
    setCheckMic(false);
    setCounter(60);
  };
  const handleChangeMic = () => {
    setCheckMic(true);
    setCounter(60);
  };
  const handleCloseMic = () => {
    setCheckMic(true);
  };
  const handleCloseLocation = () => {
    setCheck(true);
    setCheck2(false);
    setCounter(60);
  };
  const handleCloseCamera = () => {
    setCheck2(true);
    setCheckMic(false);
    setCounter(60);
  };
  const history = useHistory();
  const handleClose = () => {
    return history.push('/join-meeting');
  };
  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const signalChange = () => {
    setSignalinfo(!signalinfo);
  };

  //  ******* 12 hours Format***********

  const formatAMPM = (date) => {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours %= 12;
    hours = hours || 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? `0${minutes}` : minutes;
    const strTime = `${hours}:${minutes} ${ampm}`;
    return strTime;
  };

  const startAddTime = new Date(
    `${meeting.data.utc_start_date} ${meeting.data.utc_start_time} UTC`
  );
  const meetingTime = meeting.data ? formatAMPM(startAddTime) : '';
  const myDate = new Date();

  const getFormattedTime = (timeLeft: any = {}) => {
    const timerComponents: any = [];

    Object.keys(timeLeft).forEach((interval, index) => {
      const isLastItem = Object.keys(timeLeft).length - 1 === index;
      const strTimeValue = timeLeft[interval].toString();

      let timeFormate = strTimeValue;
      if (strTimeValue.length === 0) {
        timeFormate = '00';
      } else if (strTimeValue.length === 1) {
        timeFormate = `0${strTimeValue}`;
      }

      timerComponents.push(
        <>
          {timeFormate}
          {!isLastItem ? ':' : ''}
        </>
      );
    });
    return timerComponents;
  };

  const checkConditionsOnRemainingTime = (remainingTime: any = {}) => {
    if (Object.keys(remainingTime).length) {
      if (remainingTime.minutes === 0 && remainingTime.seconds === 0) {
        setLastMinute(true);
      }
    }
  };

  const endAddTime = new Date(startAddTime.getTime() + initialMinute * 60000);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft2(endAddTime));

  useEffect(() => {
    const timer = setTimeout(() => {
      const remainingTime = calculateTimeLeft2(endAddTime);
      checkConditionsOnRemainingTime(remainingTime);

      setTimeLeft(remainingTime);
    }, 1000);

    // Clear timeout if the component is unmounted
    return () => clearTimeout(timer);
  });

  const timeCounter = getFormattedTime(timeLeft);

  return (
    <div>
      {timeLeft.minutes === 0 && timeLeft.seconds === 0 && lastMinute ? (
        <Redirect to="/video-call" />
      ) : (
        <>
          <div className={styles.wait_video_header}>
            <div className={styles.wait_inner_header}>
              <div className={styles.wait_left_header}>
                <img src={Logo}></img>
                <p>1 on 1 call |{formatAMPM(myDate)}</p>
              </div>
              <div className={styles.wait_right_header}>
                <img src={timer}></img>
                <p> {timeCounter.length ? timeCounter : '00:00'}</p>
              </div>
            </div>
          </div>
          <div>
            <div className={styles.wait_body_wrapper}>
              <div className={styles.wait_iframe_wrapper}>
                {check && check2 && checkMic ? (
                  <div className={styles.newplayerwrap}>
                    <ReactPlayer
                      playing
                      loop
                      width="100%"
                      height="100%"
                      url={Constants.ADD_VIDEO_URL}
                    />
                    <div className={styles.ads}>Ads</div>
                  </div>
                ) : (
                  <img src={yoga} alt="" height="700px" width="100%"></img>
                )}
              </div>
            </div>
          </div>

          <div className={styles.modal_container}>
            <Modal
              disablePortal
              disableEnforceFocus
              disableAutoFocus
              open={!check}
            >
              <div className={styles.permit_video_modal}>
                <h2>
                  Postfit wants to access your{' '}
                  <span style={{ color: '#ef571b' }}>Camera</span>
                </h2>
                <div className={styles.modal_buttons}>
                  <Button
                    variant="contained"
                    color="primary"
                    style={{ marginTop: '35px' }}
                    onClick={handleChangeCamera}
                    size="large"
                  >
                    {' '}
                    Accept{' '}
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    style={{ marginTop: '35px' }}
                    onClick={handleCloseLocation}
                    size="large"
                  >
                    {' '}
                    Decline{' '}
                  </Button>
                </div>
              </div>
            </Modal>
          </div>
          <div className={styles.modal_container}>
            <Modal
              disablePortal
              disableEnforceFocus
              disableAutoFocus
              open={!check2}
            >
              <div className={styles.permit_video_modal}>
                <h2>
                  Postfit wants to access your{' '}
                  <span style={{ color: '#ef571b' }}>Location</span>
                </h2>
                <div className={styles.modal_buttons}>
                  <Button
                    variant="contained"
                    color="primary"
                    style={{ marginTop: '33px' }}
                    onClick={handleChange2}
                    size="large"
                  >
                    {' '}
                    Accept{' '}
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    style={{ marginTop: '30px' }}
                    onClick={handleCloseCamera}
                    size="large"
                  >
                    {' '}
                    Decline{' '}
                  </Button>
                </div>
              </div>
            </Modal>
          </div>
          <div className={styles.modal_container}>
            <Modal
              disablePortal
              disableEnforceFocus
              disableAutoFocus
              open={!checkMic}
            >
              <div className={styles.permit_video_modal}>
                <h2>
                  Postfit wants to access your{' '}
                  <span style={{ color: '#ef571b' }}>Microphone</span>
                </h2>
                <div className={styles.modal_buttons}>
                  <Button
                    variant="contained"
                    color="primary"
                    style={{ marginTop: '33px' }}
                    onClick={handleChangeMic}
                    size="large"
                  >
                    {' '}
                    Accept{' '}
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    style={{ marginTop: '30px' }}
                    onClick={handleCloseMic}
                    size="large"
                  >
                    {' '}
                    Decline{' '}
                  </Button>
                </div>
              </div>
            </Modal>
          </div>
          <div className={styles.wait_video_footer_wrapper}>
            <div className={styles.wait_inner_wrapper}>
              {signalinfo ? (
                <Signal upload={uploadSp} download={downloadSp} />
              ) : (
                ''
              )}
              <div
                className={styles.wait_signals}
                aria-hidden="true"
                title="signal"
                onClick={signalChange}
              >
                <img src={signals}></img>
              </div>

              <div className={styles.wait_center_items}>
                <div
                  className={styles.wait_micoff}
                  aria-hidden="true"
                  title="Mute / Unmute"
                >
                  <img src={micoff} alt="" style={{ height: '20px' }}></img>
                </div>
                <div
                  className={styles.wait_vidoff}
                  aria-hidden="true"
                  title="Start / Stop camera"
                >
                  <img src={videooff} alt="" style={{ height: '20px' }}></img>
                </div>
                <div
                  onClick={handleClose}
                  className={styles.wait_hangup}
                  aria-hidden="true"
                  title="Leave"
                >
                  <img src={hangup} alt="" style={{ height: '25px' }}></img>
                </div>
              </div>
              <div className={styles.wait_right_items}>
                <div
                  className={styles.wait_message}
                  aria-hidden="true"
                  title="Start / Stop Chat"
                >
                  <img src={message}></img>
                </div>
                <div
                  className={styles.wait_caption}
                  aria-hidden="true"
                  title="caption"
                >
                  <img src={cc} alt=""></img>
                </div>
                <div
                  onClick={handleClick}
                  className={styles.wait_info}
                  aria-hidden="true"
                  title="info"
                >
                  <img src={info} alt=""></img>
                </div>
              </div>
            </div>
            <Popper id={id} open={open} anchorEl={anchorEl} transition>
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                  <div className={styles.wait_popper_style}>
                    <p> {meeting.data.trainer_name} </p>
                    <p className={styles.popper_timer}>{meetingTime}</p>
                  </div>
                </Fade>
              )}
            </Popper>
          </div>
        </>
      )}
    </div>
  );
};
export default WaitingRoom;

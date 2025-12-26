/* ================================
      Join Meeting Row
   ================================ */
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import LinearProgress from '@material-ui/core/LinearProgress';
import { useDispatch } from 'react-redux';
import calendar from '../images/calendar.png';
import style from './style.module.css';
import '../App.global.css';
import { calculateTimeLeft } from '../utils/CommonUtils';
import { setMeeting, setRemainTime } from '../actions';

const MeetRow = (props: any) => {
  const history = useHistory();
  const dispatch = useDispatch();
  const [isMeetingTime, setIsMeetingTime] = useState(false);
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    type: '',
    msg: '',
  });
  //  ******* 12 hours Format***********

  const formatAMPM = (date: any) => {
    const addedMinutesDate = new Date(date);
    addedMinutesDate.setMinutes(date.getMinutes() + 30);
    let addedMinutes: any = addedMinutesDate.getMinutes();
    addedMinutes = addedMinutes < 10 ? `0${addedMinutes}` : addedMinutes;

    let addedHours = addedMinutesDate.getHours();
    const ampmAddedHours = addedHours >= 12 ? 'PM' : 'AM';
    addedHours %= 12;
    addedHours = addedHours || 12; // the hour '0' should be '12'

    let mint = date.getMinutes();
    let hrs = date.getHours();
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs %= 12;
    hrs = hrs || 12; // the hour '0' should be '12'
    mint = mint < 10 ? `0${mint}` : mint;
    const strTime = `${hrs}:${mint}${ampm}-${addedHours}:${addedMinutes} ${ampmAddedHours}`;
    return strTime;
  };

  const actualDateTime = new Date(
    `${props.meetData.utc_start_date} ${props.meetData.utc_start_time} UTC`
  );
  const time = formatAMPM(actualDateTime);
  const meetingTimeFormat = ['hours', 'minutes', 'seconds'];

  const [timeLeft, setTimeLeft]: any = useState(
    calculateTimeLeft(actualDateTime, meetingTimeFormat)
  );

  //  ******* Timer for meetings ***********

  useEffect(() => {
    const timer = setTimeout(() => {
      const remainingTime = calculateTimeLeft(
        actualDateTime,
        meetingTimeFormat
      );
      setTimeLeft(remainingTime);
    }, 1000);

    // Clear timeout if the component is unmounted
    return () => clearTimeout(timer);
  });
  const timerComponents: any = [];

  Object.keys(timeLeft).forEach((interval, index) => {
    const isLastItem = Object.keys(timeLeft).length - 3 === index;
    const strTimeValue = timeLeft[interval].toString();
    let timeFormate = strTimeValue;
    if (strTimeValue.length === 0) {
      timeFormate = '00';
    } else if (strTimeValue.length === 1) {
      timeFormate = `0${strTimeValue}`;
    }
    if (interval !== 'subMinutes' && interval !== 'days') {
      timerComponents.push(
        <>
          {timeFormate}
          {!isLastItem ? ':' : ''}
        </>
      );
    }
  });

  const joinMeeting = () => {
    dispatch(setMeeting(props.meetData));
    if (
      !props.meetData.appointment_code ||
      props.meetData.appointment_code === ''
    ) {
      setSnackbar({
        ...snackbar,
        isOpen: true,
        type: 'error',
        msg: 'Meeting ID not exist!!',
      });
    } else if (
      timerComponents[0].props.children[0] === '00' &&
      timerComponents[1].props.children[0] === '00' &&
      timerComponents[2].props.children[0] === '00'
    ) {
      history.push('/video-call');
    } else {
      localStorage.setItem('remainingMinutes', timeLeft.subMinutes);
      console.log('timeLeft****', props.meetData.meet_id);
      history.push('/waiting-room');
    }
  };
  return (
    <table className={style.table} cellSpacing="0" cellPadding="0">
      {/* <tr>
        <th></th>
        <th>Trainer Name</th>
        <th></th>
        <th></th>
        <th></th>
        <th></th>
      </tr> */}
      <tr>
        <td>
          <img className={style.calendarLogo} src={calendar} alt=""></img>
        </td>
        <td>
          {props.meetData.trainer_name ? props.meetData.trainer_name : ''}
        </td>
        <td>
          <p>
            {props.meetData.utc_start_date ? props.meetData.utc_start_date : ''}
            <br />
            <span style={{ color: '#ef571b', fontWeight: 'bold' }}></span>
          </p>
        </td>

        <td className={style.textcol}>
          {' '}
          <div className={style.txt}>
            <p>
              {' '}
              {props.meetData?.category_name
                ? props.meetData.category_name
                : ''}{' '}
              <br />
              {time}
            </p>
          </div>
        </td>
        <td>
          {' '}
          <div
            className={`${style.timeWrap} ${
              isMeetingTime ? style.time_wrap_hide : ''
            }`}
          >
            <br />
            {timerComponents.length === 0 ? (
              <div className={style.time}>Ended</div>
            ) : timerComponents.length > 0 ? (
              <>
                {props.meetData?.status !== 'S' ? (
                  timeLeft.days === 0 && timeLeft.hours <= 2 ? (
                    <>
                      <div className={style.timeForamt}>HH/MM/SS</div>
                      <div className={style.time}>
                        {timerComponents.length ? timerComponents : '00:00:00'}
                      </div>
                    </>
                  ) : timeLeft.hours >= 3 ? (
                    props.meetData?.status === 'S' ? (
                      'Canceled'
                    ) : (
                      'Not Started'
                    )
                  ) : (
                    ''
                  )
                ) : (
                  'Canceled'
                )}
              </>
            ) : (
              <LinearProgress color="primary" />
            )}
          </div>
        </td>
        <td className={style.joincol}>
          {timerComponents.length > 0 &&
            props.meetData?.status !== 'S' &&
            timerComponents[0].props.children[0] === '00' &&
            timerComponents[1].props.children[0] <= 15 && (
              <button className={style.join} onClick={() => joinMeeting()}>
                Join
              </button>
            )}
        </td>
      </tr>
    </table>
  );
};
export default MeetRow;

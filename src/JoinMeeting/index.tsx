/* ================================
      Join Meeting Module
   ================================ */
   import React, { useEffect, useState } from 'react';
   import '../App.global.css';
   import { Link, useHistory } from 'react-router-dom';
   import { useDispatch } from 'react-redux';
   import axios from 'axios';
   import CircularProgress from '@material-ui/core/CircularProgress';
   import { createTheme, ThemeProvider } from '@material-ui/core';
   import { orange } from '@material-ui/core/colors';
  //  import { setMeeting, unsetFitnessSession } from '../actions';
   import Header from '../Header';
   import Footer from '../Footer';
   import Chat from '../Chat';
   import style from './style.module.css';
   import calender from '../images/calendar.png';
   import video from '../images/video.svg';
   import SnackbarComponent from '../utils/Snackbar';
   import Constants from '../utils/Constant';
   import { calculateTimeLeft } from '../utils/CommonUtils';
   
   const theme = createTheme({
     palette: {
       primary: {
         main: orange[800],
       },
     },
   });
   const JoinMeeting = () => {
     const dispatch = useDispatch();
     const [enableMeetResponse, setEnableMeetResponse] = useState(false);
     const [dateTime, setDateTime] = useState('');
     const [timeLeft, setTimeLeft]: any = useState();
     const [meetData, setMeetData]: any = useState();
     const [snackbar, setSnackbar] = useState({
       isOpen: false,
       type: '',
       msg: '',
     });
   
     //  *******Add request for getting Data from Dashboard API***********
   
     const token = localStorage.getItem('token');
     const options = {
       headers: {
         'X-Auth-Token': token,
         'content-type': 'application/json',
       },
     };
     const data = {
       action: 'current',
     };
   
     const url = `${Constants.APP_API_URL}dashboard`;
     const history = useHistory();
     const meetingTimeFormat = ['hours', 'minutes', 'seconds'];
     /*   useEffect(() => {
       axios
         .post(url, data, options)
         .then((res) => {
           const latest = res.data.data[0];
           if (typeof latest === 'undefined') {
             setEnableMeetResponse(true);
           } else if (!latest.appointment_code || latest.appointment_code === '') {
             setEnableMeetResponse(true);
           } else {
             setEnableMeetResponse(true);
             setMeetData(latest);
             dispatch(setMeeting(latest));
             const actualDateTime: any = new Date(
               `${latest.utc_start_date} ${latest.utc_start_time} UTC`
             );
             setDateTime(actualDateTime);
   
             setTimeLeft(calculateTimeLeft(actualDateTime, meetingTimeFormat));
           }
           return true;
         })
         .catch((error) => {
           console.log(error);
         });
     }, []); */
   
     //  *******Add counter for time left and start meeting***********
   
     useEffect(() => {
       if (dateTime) {
         const timer = setTimeout(() => {
           const remainingTime = calculateTimeLeft(dateTime, meetingTimeFormat);
           setTimeLeft(remainingTime);
         }, 1000);
         return () => clearTimeout(timer);
       }
      //  dispatch(unsetFitnessSession());
   
       // Clear timeout if the component is unmounted
     }, [dateTime]);
   
     //  *******Validation if api have missing or undefined data***********
   
     const joinMeeting = () => {
       history.push('/liveFitness-countDown');
   
       /*  console.log('**123****', meetData, '&&&&', timeLeft);
       if (typeof meetData === 'undefined' || Object.keys(timeLeft).length === 0) {
         setSnackbar({
           ...snackbar,
           isOpen: true,
           type: 'error',
           msg: 'No Slot Available!!',
         });
       } else if (meetData) {
         if (!meetData.appointment_code || meetData.appointment_code === '') {
           setSnackbar({
             ...snackbar,
             isOpen: true,
             type: 'error',
             msg: 'Meeting ID not exist!!',
           });
         }
    */
       //  *******Redirect on the basis of time left***********
   
       /*  if (
           Object.keys(timeLeft).length > 0 &&
           timeLeft.hours === 0 &&
           timeLeft.minutes <= 15
         ) {
           history.push('/video-call');
         } 
       } */
     };
     return (
       <>
         <SnackbarComponent snackbar={snackbar} setSnackbar={setSnackbar} />
         <div className={style.wrapper2}>
           <Header />
           <ThemeProvider theme={theme}>
             <div className={style.join_Wrap}>
               <div className={style.joinlogoWrap}>
                 <div className={style.header_option}>
                   <h2>MY MEETINGS</h2>
                 </div>
               </div>
               <div className={style.joininnerBody}>
                 <div onClick={joinMeeting}>
                   <div className={style.video_icon}>
                     <img src={video}></img>
                   </div>
                   <p className={style.text}> Live Fitness Party</p>
                 </div>
   
                 <div>
                   <Link to="/join-schedule">
                     <div className={style.calender_icon}>
                       <img src={calender}></img>
                     </div>
                   </Link>
                   <p className={style.text}>1-1 Session</p>
                 </div>
               </div>
             </div>
           </ThemeProvider>
           <Chat />
           <Footer />
         </div>
       </>
     );
   };
   
   export default JoinMeeting;
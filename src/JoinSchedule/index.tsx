/* ================================
      Join Schedule Module
   ================================ */
   import React, { useEffect, useState } from 'react';
   import axios from 'axios';
   import CircularProgress from '@material-ui/core/CircularProgress';
   import { createTheme, ThemeProvider } from '@material-ui/core/styles';
   import orange from '@material-ui/core/colors/orange';
   import moment from 'moment';
   import style from './style.module.css';
   import Header from '../Header/index';
   import '../App.global.css';
   import Footer from '../Footer';
   import Chat from '../Chat';
   import MeetRow from './meetingRow';
   import Constants from '../utils/Constant';
   
   const theme = createTheme({
     palette: {
       primary: {
         main: orange[800],
       },
     },
   });
   
   const JoinSchedule = () => {
     const [upComingMeetingData, setUpComingMeetingData]: any = useState([]);
     const [todayMeetingData, setTodayMeetingData]: any = useState([]);
     const [loading, setLoading] = useState(false);
     const [showlistone, setShowlistone] = useState(true);
     const [showlisttwo, setShowlisttwo] = useState(false);
   
     const token = localStorage.getItem('token');
     useEffect(() => {
       setLoading(true);
       /* =================================================================================
       ******* get request for upcoming listing through param "upcoming" ******
       ================================================================================= */
   
       const param = {
         action: 'upcoming',
         timeZoneOffset: moment().format('Z'),
         date: moment().format('YYYY-MM-DD HH:mm:ss'),
       };
       const options = {
         headers: {
           'X-Auth-Token': token,
           'content-type': 'application/json',
         },
       };
       const url = `${Constants.APP_API_URL}dashboard`;
       axios
         .post(url, param, options)
         .then((res) => {
           setLoading(false);
           setUpComingMeetingData(res.data.data);
           return true;
         })
         .catch((error) => {
           setLoading(false);
           console.log(error);
         });
       /* =================================================================================
       ******* get request for today listing through param "today" ******
       ================================================================================= */
   
       const todayParam = {
         action: 'today',
         timeZoneOffset: moment(new Date()).format('Z'),
         date: moment().format('YYYY-MM-DD HH:mm:ss'),
       };
       axios
         .post(url, todayParam, options)
         .then((res) => {
           setLoading(false);
           setTodayMeetingData(res.data.data);
           return true;
         })
         .catch((error) => {
           setLoading(false);
           console.log(error);
         });
     }, []);
     const handleChangeone = () => {
       setShowlistone(true);
       setShowlisttwo(false);
     };
     const handleChangetwo = () => {
       setShowlistone(false);
       setShowlisttwo(true);
     };
     return (
       <>
         <div className="wrapper">
           <div className="meet_schedule_body">
             <Header />
             <ThemeProvider theme={theme}>
               <div className={style.MeetWrap}>
                 <div className={style.logoWrap}>
                   <div className={style.header_option}>
                     <h2>MY BOOKINGS</h2>
                   </div>
                 </div>
                 <div className={style.buttonContainer}>
                   <div className={style.meetingButtons}>
                     <button
                       className={
                         showlistone === true ? style.activeMeetingButtons : ''
                       }
                       onClick={handleChangeone}
                     >
                       Today{showlistone}
                     </button>
                     <button
                       onClick={handleChangetwo}
                       className={
                         showlisttwo === true ? style.activeMeetingButtons : ''
                       }
                     >
                       Upcoming
                     </button>
                   </div>
                 </div>
                 <div className={style.innerBody}>
                   {showlistone ? (
                     todayMeetingData.length !== 0 ? (
                       todayMeetingData.map((data: any, index: any) => {
                         return (
                           <>
                             <div>
                               <MeetRow meetData={data} key={index} />
                             </div>
                           </>
                         );
                       })
                     ) : todayMeetingData.length === 0 && !loading ? (
                       <div className={style.noDataFound}>No Data Found</div>
                     ) : (
                       <div className={style.loader}>
                         <CircularProgress color={'primary'} />
                       </div>
                     )
                   ) : (
                     ''
                   )}
                   {showlisttwo ? (
                     upComingMeetingData.length !== 0 ? (
                       upComingMeetingData.map((data: any, index: any) => {
                         return (
                           <>
                             <div>
                               <MeetRow meetData={data} key={index} />
                             </div>
                           </>
                         );
                       })
                     ) : upComingMeetingData.length === 0 && !loading ? (
                       <div className={style.noDataFound}>No Data Found</div>
                     ) : (
                       <div className={style.loader}>
                         <CircularProgress color={'primary'} />
                       </div>
                     )
                   ) : (
                     ''
                   )}
                 </div>
               </div>
             </ThemeProvider>
             <Chat />
             <Footer />
           </div>
         </div>
       </>
     );
   };
   export default JoinSchedule;
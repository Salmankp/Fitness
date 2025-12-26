import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  useHistory,
  Redirect,
} from 'react-router-dom';
import {
  ThemeProvider,
  createMuiTheme,
  makeStyles,
} from '@material-ui/core/styles';
import { deepOrange } from '@material-ui/core/colors';
import { createStore } from 'redux';
import { Provider, useSelector } from 'react-redux';
import { ipcRenderer } from 'electron';
import VideoCall from './VideoCall/index';
import Header from './Header/index';
import JoinMeeting from './JoinMeeting';
import MailTemp from './MailTemp';
import LoginForm from './LoginForm/index';
import Chat from './Chat/index';
import Footer from './Footer/index';
import './App.global.css';
import ForgotPassword from './ForgotPassword/index';
import ThankYouComponent from './ThankYou/index';
import PaymentSuccess from './PaymentSuccess/index';
import JoinSchedule from './JoinSchedule/index';
// import JoinSchedule from './JoinSchedule/index';
import VideoPopup from './VideoPopup/index';
import WaitingRoom from './WaitingRoom/index';
import ReviewSuccess from './ReviewSuccess/index';
import ReviewConsultant from './ReviewConsultant';
import allReducers from './reducers';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import ResetPassword from './ResetPassword';

const store = createStore(
  allReducers
  // window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

const useStyles = makeStyles((theme: any) => ({
  root: {
    '& .MuiTextField-root': {
      margin: theme.spacing(1),
      width: '35ch',
      marginLeft: '-15px',
      marginTop: '0px',
      height: '23px',
    },
  },
}));
const theme = createMuiTheme({
  palette: {
    primary: {
      main: deepOrange[500],
    },
  },
});
const login = () => {
  return (
    <div>
      <ThemeProvider theme={theme}>
        <div className="wrapper">
          <Header />
          <LoginForm />
          <Chat />
          <Footer />
        </div>
      </ThemeProvider>
    </div>
  );
};

export default function App() {
  const [endCall, setEndCall] = useState(false);
  // const history = useHistory();
  // ipcRenderer.on('mainLog', (event, data) => {
  //   console.log(data);
  //   setEndCall(true);
  //   // history.push('/thank-you');
  // });
  // const ipc = (url: any) => {
  //   history.push(url);
  // };
  // const loggedUser = useSelector((state: any) => state.authUser);
  // console.log('|||||', endCall);
  return (
    <>
      <Provider store={store}>
        <Router>
          <Switch>
            <ProtectedRoute
              exact
              path="/payment-success"
              component={PaymentSuccess}
            />
            <ProtectedRoute
              exact
              path="/review-consultant"
              component={ReviewConsultant}
            />
            <ProtectedRoute exact path="/video-call" component={VideoCall} />
            <ProtectedRoute
              exact
              path="/join-schedule"
              component={JoinSchedule}
            />
            <ProtectedRoute
              exact
              path="/waiting-room"
              component={WaitingRoom}
            />
            <ProtectedRoute exact path="/popup" component={VideoPopup} />
            <ProtectedRoute
              exact
              path="/thank-you"
              component={ThankYouComponent}
            />
            {/* <ProtectedRoute
              exact
              path="/review-consultant"
              component={ReviewConsultant}
            /> */}
            <ProtectedRoute
              exact
              path="/waiting-room"
              component={WaitingRoom}
            />
            <ProtectedRoute
              exact
              path="/review-success"
              component={ReviewSuccess}
            />
            <ProtectedRoute exact path="/mail-temp" component={MailTemp} />
            {/* <Route path="/join-comp">
            <JoinSchedule />
          </Route> */}
            <ProtectedRoute
              exact
              path="/join-meeting"
              component={JoinMeeting}
            />
            <ProtectedRoute
              exact
              path="/reset-password"
              component={ResetPassword}
            />
            <PublicRoute exact path="/forgot" component={ForgotPassword} />

            <Route path="/" component={login} />
          </Switch>
        </Router>
      </Provider>
    </>
  );
}

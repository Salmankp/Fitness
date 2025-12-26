/* ================================
      Login Module
   ================================ */
import React, { useEffect, useState } from 'react';
import { TextField, Checkbox, FormControlLabel } from '@material-ui/core';
import { Link, useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { shell } from 'electron';
import { withStyles } from '@material-ui/core/styles';

import { green } from '@material-ui/core/colors';
import style from './style.module.css';
import passLogo from '../images/passlogo.svg';
import passwordShow from '../images/password-show.svg';
import { loggedIn } from '../actions';
import SnackbarComponent from '../utils/Snackbar';
import Constants from '../utils/Constant';

const GreenCheckbox = withStyles({
  root: {
    color: green[400],
    '&$checked': {
      color: green[600],
    },
  },
  checked: {},
})((props) => <Checkbox color="default" {...props} />);
const LoginForm = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [validate, setValidate] = useState(false);
  const [validText, setValidText] = useState('');

  const [pass, setPass] = useState('');
  const [rem, setRemember] = useState(false);
  const [rememberCheck, setRememberCheck] = useState(true);
  const history = useHistory();
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    type: '',
    msg: '',
  });
  useEffect(() => {
    const currentTime = new Date();
    if (localStorage.getItem('remember') !== null) {
      const userEmail = localStorage.getItem('email');
      const userPassword = localStorage.getItem('password');
      const userRemember = localStorage.getItem('remember');
      JSON.parse(localStorage.getItem('currentUser') || '{}');
      setEmail(userEmail !== null ? userEmail : '');
      setPass(userPassword !== null ? userPassword : '');
      // eslint-disable-next-line no-unneeded-ternary
      setRemember(userRemember !== null ? true : false);
    } else if (currentTime.getTime()) {
      localStorage.removeItem('email');
      localStorage.removeItem('password');
      localStorage.removeItem('remember');
    }
    localStorage.getItem('email');
    localStorage.getItem('password');
    localStorage.getItem('remember');
  }, []);

  const openWebsite = () => {
    shell.openExternal(Constants.APP_URL);
  };
  const privacy = () => {
    shell.openExternal(`${Constants.APP_URL}privacy-policy`);
  };
  const termCondition = () => {
    shell.openExternal(`${Constants.APP_URL}terms-of-use`);
  };
  const contactUs = () => {
    shell.openExternal(`${Constants.APP_URL}contactus`);
  };
  const handleRememberMe = () => {
    if (!rem === false) {
      setShowPass(false);
      setRememberCheck(true);
    }
    setRemember(!rem);
  };

  //* ****** Submit Form*******

  const submitForm = () => {
    if (email === '' || pass === '') {
      setValidText('Please Enter All Fields!!');
      setValidate(true);
      return true;
    }
    const pattern = new RegExp(
      /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i
    );

    if (!pattern.test(email)) {
      setValidText('Please enter valid email address.');
      setValidate(true);
      return true;
    }
    //  *******post request for Login API***********

    setValidate(false);
    const url = `${Constants.APP_API_URL}login`;
    const data = {
      email,
      password: pass,
      type: 'T',
    };
    axios
      .post(url, data)
      .then((res) => {
        if (rem === true) {
          let expiration: any;
          // eslint-disable-next-line prefer-const
          expiration = new Date();
          let month = expiration.getMonth();
          month += 1;
          expiration.setMonth(month);
          const expirationDate: any = expiration.getTime();
          localStorage.setItem('expirationDate', expirationDate);
          localStorage.setItem('email', email);
          localStorage.setItem('password', pass);
          localStorage.setItem('remember', '1');
        } else {
          localStorage.removeItem('email');
          localStorage.removeItem('password');
          localStorage.removeItem('remember');
        }
        localStorage.setItem('isForgotPassword', res.data.is_forgot_password);
        if (res.data.ResponseCode === '0') {
          setValidate(true);
          setValidText(res.data.ResponseText);
        } else {
          if (res.data.is_forgot_password === 'false') {
            setSnackbar({
              ...snackbar,
              isOpen: true,
              type: 'success',
              msg: 'Login Successfully!!',
            });
          }
          setTimeout(() => {
            localStorage.setItem('token', res.data.token);
            sessionStorage.setItem('user_type', res.data.type);
            sessionStorage.setItem('user', JSON.stringify(res.data.data));
            dispatch(loggedIn());
            if (res.data.is_forgot_password === 'true') {
              history.push('/reset-password');
            } else {
              history.push('/join-meeting');
            }
            return true;
          }, 2000);
        }
        return true;
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      submitForm();
    }
  };
  return (
    <>
      <SnackbarComponent snackbar={snackbar} setSnackbar={setSnackbar} />
      <div className={style.login_wrapper}>
        {process.env.API_URL}
        <div className={style.heading}>LOGIN</div>
        <div className={style.inputfileds}>
          <div className={style.fileds_wrap}>
            <div className={style.fieldWrap}>
              <div className={style.label}>Email</div>
              <TextField
                onKeyDown={(e) => handleKeyDown(e)}
                value={email}
                className={style.inputfiled}
                variant={'outlined'}
                size={'small'}
                type="text"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={style.fieldWrap}>
              <div className={style.label}>Password</div>
              <div className={style.passfielswrap}>
                {showPass}
                <TextField
                  onKeyDown={(e) => handleKeyDown(e)}
                  value={pass}
                  className={style.inputfiled}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Password"
                  variant={'outlined'}
                  size={'small'}
                  onPaste={(e) => {
                    e.preventDefault();
                    return false;
                  }}
                  onCopy={(e) => {
                    e.preventDefault();
                    return false;
                  }}
                  onChange={(e) => {
                    setPass(e.target.value);
                    setRememberCheck(false);
                  }}
                />
                {!rem || !rememberCheck ? (
                  <img
                    src={!showPass ? passLogo : passwordShow}
                    onClick={() => {
                      setShowPass(!showPass);
                    }}
                    alt="pass"
                  ></img>
                ) : (
                  ''
                )}
              </div>
              <div className={style.check_forget}>
                <FormControlLabel
                  onKeyDown={(e) => handleKeyDown(e)}
                  onChange={handleRememberMe}
                  checked={rem}
                  control={<GreenCheckbox />}
                  label=""
                />
                <span className={style.label_text}>Remember me</span>
                <Link className={style.forgot_pass} to="/forgot">
                  Forgot Password?
                </Link>
              </div>
            </div>
          </div>
          {validate && (
            <div className={style.validation_div}>
              <p>{validText}</p>
            </div>
          )}
          <div className={style.login_btns}>
            <button
              onClick={() => submitForm()}
              onKeyDown={(e) => handleKeyDown(e)}
            >
              LOGIN
            </button>
          </div>
        </div>

        <div className={style.footerwrap}>
          <p className={style.privacyText}>
            By Login, I agree to the
            <span onClick={() => privacy()}> Privacy Policy</span> and
            <span onClick={() => termCondition()}> Terms of Services</span>
          </p>
          <div className={style.or}>or</div>
          <div className={style.login_btns}>
            <button onClick={() => openWebsite()}>Register</button>
          </div>
          <p className={style.privacyText}>
            <span onClick={() => contactUs()}> Contact Us</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginForm;

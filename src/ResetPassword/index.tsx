/* ================================
      Reset Password Component
   ================================ */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import React, { useState } from 'react';
import { TextField, Checkbox } from '@material-ui/core';
import { Link, useHistory } from 'react-router-dom';
import axios from 'axios';
import { withStyles } from '@material-ui/core/styles';
import { green } from '@material-ui/core/colors';
import style from './style.module.css';
import passLogo from '../images/passlogo.svg';
import passwordShow from '../images/password-show.svg';
import SnackbarComponent from '../utils/Snackbar';
import Header from '../Header';
import Footer from '../Footer';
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
const ResetPassword = () => {
  const [oldPass, setOldPass] = useState('');
  const [showOldPass, setShowOldPass] = useState(false);
  const [newPass, setNewPass] = useState('');
  const [showNewPass, setShowNewPass] = useState(false);
  const [confirmPass, setConfirmPass] = useState('');
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [validate, setValidate] = useState(false);
  const [validText, setValidText] = useState('');
  const history = useHistory();
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    type: '',
    msg: '',
  });

  //  *******Submit Form Method for Reset Password***********

  const submitForm = () => {
    if (oldPass === '' || newPass === '' || confirmPass === '') {
      setValidText('Please Enter All Fields!!');
      setValidate(true);
      return true;
    }
    setValidate(false);

    const url = `${Constants.APP_API_URL}change-password`;
    const token = localStorage.getItem('token');
    const options = {
      headers: {
        'X-Auth-Token': token,
        'content-type': 'application/json',
      },
    };
    const data = {
      oldpassword: oldPass,
      newpassword: newPass,
      confirmpassword: confirmPass,
    };
    axios
      .post(url, data, options)
      .then((res) => {
        let expiration: any;
        // eslint-disable-next-line prefer-const
        expiration = new Date();
        let month = expiration.getMonth();
        month += 1;
        expiration.setMonth(month);
        const expirationDate: any = expiration.getTime();
        localStorage.setItem('expirationDate', expirationDate);
        localStorage.setItem('password', newPass);
        if (res.data.ResponseCode === '0') {
          setValidate(true);
          setValidText(res.data.ResponseText);
        } else {
          setSnackbar({
            ...snackbar,
            isOpen: true,
            type: 'success',
            msg: 'Change Password Successfully!!',
          });
          localStorage.removeItem('isForgotPassword');
          setTimeout(() => {
            history.push('/join-meeting');
            return true;
          }, 2000);
        }
        return true;
      })
      .catch((error) => {
        alert(2);
        console.log('error', error.response.data.ResponseText);
        setValidate(true);
        setValidText(error.response.data.ResponseText);
      });
  };
  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      submitForm();
    }
  };
  return (
    <>
      <div className={style.wrapper}>
        <Header />
        <SnackbarComponent snackbar={snackbar} setSnackbar={setSnackbar} />
        <div className={style.login_wrapper}>
          <div className={style.heading}>Change Password</div>
          <div className={style.inputfileds}>
            <div className={style.fileds_wrap}>
              <div className={style.fieldWrap}>
                <div className={style.label}>Old Password</div>
                <div className={style.passfielswrap}>
                  {showOldPass}
                  <TextField
                    value={oldPass}
                    className={style.inputfiled}
                    type={showOldPass ? 'text' : 'password'}
                    placeholder="Old Password"
                    variant={'outlined'}
                    size={'small'}
                    onChange={(e) => setOldPass(e.target.value)}
                  />
                  <img
                    src={!showOldPass ? passLogo : passwordShow}
                    onClick={() => {
                      setShowOldPass(!showOldPass);
                    }}
                    alt="pass"
                  ></img>
                </div>
              </div>
              <div className={style.fieldWrap}>
                <div className={style.label}>New Password</div>
                <div className={style.passfielswrap}>
                  {showNewPass}
                  <TextField
                    value={newPass}
                    className={style.inputfiled}
                    type={showNewPass ? 'text' : 'password'}
                    placeholder="New Password"
                    variant={'outlined'}
                    size={'small'}
                    onChange={(e) => setNewPass(e.target.value)}
                  />
                  <img
                    src={!showNewPass ? passLogo : passwordShow}
                    onClick={() => {
                      setShowNewPass(!showNewPass);
                    }}
                    alt="pass"
                  ></img>
                </div>
              </div>
              <div className={style.fieldWrap}>
                <div className={style.label}>Confirm Password</div>
                <div className={style.passfielswrap}>
                  {showConfirmPass}
                  <TextField
                    value={confirmPass}
                    className={style.inputfiled}
                    type={showConfirmPass ? 'text' : 'password'}
                    placeholder="Confirm Password"
                    variant={'outlined'}
                    size={'small'}
                    onChange={(e) => setConfirmPass(e.target.value)}
                  />
                  <img
                    src={!showConfirmPass ? passLogo : passwordShow}
                    onClick={() => {
                      setShowConfirmPass(!showConfirmPass);
                    }}
                    alt="pass"
                  ></img>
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
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResetPassword;

/* ================================
      Forgot Password Module
   ================================ */
import React, { useState } from 'react';
import '../App.global.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { TextField } from '@material-ui/core';

import Header from '../Header/index';
import style from './style.module.css';
import Footer from '../Footer';
import SnackbarComponent from '../utils/Snackbar';
import Constants from '../utils/Constant';

const ForgotPassword = () => {
  const [username, setUsername] = useState('');
  const [validText, setValidText] = useState('');
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    type: '',
    msg: '',
  });

  const [validate, setValidate] = useState(false);

  //  *******Submit Form Method***********

  const submitForm = () => {
    if (username === '') {
      setValidText('Please Enter All Fields!!');
      setValidate(true);
      return true;
    }
    const pattern = new RegExp(
      /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i
    );

    if (!pattern.test(username)) {
      setValidText('Please enter valid email address.');
      setValidate(true);
      return true;
    }
    setValidate(false);
    const url = `${Constants.APP_API_URL}forgot-password`;
    const data = {
      email: username,
    };
    axios
      .post(url, data)
      .then((res) => {
        if (res.data.ResponseCode === '0') {
          setValidate(true);
          setValidText(res.data.ResponseText);
          console.log('res', res.data.ResponseText);
        } else {
          setSnackbar({
            ...snackbar,
            isOpen: true,
            type: 'success',
            msg: res.data.ResponseText,
          });
        }
        return true;
      })
      .catch((err) => {});
  };

  return (
    <div>
      <div className="wrapper">
        <Header />
        <SnackbarComponent snackbar={snackbar} setSnackbar={setSnackbar} />

        <div className={style.login_wrapper}>
          <div className={style.heading}>RECOVER PASSWORD</div>

          <div className={style.inputfileds}>
            <div className={style.fieldWrap}>
              <div className={style.label}>Please enter your email</div>
              <TextField
                className={style.inputfiled}
                variant={'outlined'}
                size={'small'}
                type="text"
                placeholder="Email"
                onChange={(e) => setUsername(e.target.value)}
              />
              <br />
              <div className={style.btn_wrap}>
                {validate && (
                  <div className={style.validation_div}>
                    <p>{validText}</p>
                  </div>
                )}
                <div className={style.login_btns}>
                  <button onClick={() => submitForm()}>SUBMIT</button>
                </div>
                <div className={style.regbtn}>
                  <Link to="/">BACK TO LOGIN</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default ForgotPassword;

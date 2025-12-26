/* ================================
      Header for all components
   ================================ */
import React from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import style from './style.module.css';
import Logo from '../images/logo.png';
import { loggedOut } from '../actions';

const Header = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  const loggedUser = useSelector((state: any) => state.authUser);

  //  *******logout Method remove session and states***********

  const logout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('user');
    dispatch(loggedOut());
    history.push('/');
  };
  return (
    <div className={style.header_main}>
      <div className={style.header_wrap}>
        {loggedUser.isAuthenticated ? (
          <>
            {localStorage.getItem('isForgotPassword') &&
            location.pathname === '/reset-password' ? (
              <Link to="/reset-password">
                <img src={Logo} />
              </Link>
            ) : (
              <Link to="/join-meeting">
                <img src={Logo} />
              </Link>
            )}

            <div className={style.wrapper}>
              <div className={style.auth_heading}>
                <p>
                  Hi,{' '}
                  {loggedUser.data.firstname ? loggedUser.data.firstname : ''}{' '}
                  {loggedUser.data.lastname ? loggedUser.data.lastname : ''}
                </p>
              </div>
              <div className={style.button_header}>
                {localStorage.getItem('isForgotPassword') &&
                location.pathname === '/reset-password' ? (
                  <Link to="/join-meeting" className={style.logout}>
                    Cancel
                  </Link>
                ) : (
                  <Link to="/" className={style.logout} onClick={logout}>
                    Logout
                  </Link>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className={style.header_logo}>
            <Link to="/">
              <img src={Logo} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;

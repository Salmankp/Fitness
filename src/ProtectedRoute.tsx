import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';

function ProtectedRoute({ component: Component, ...restOfProps }) {
  // const isAuthenticated = localStorage.getItem('isAuthenticated');
  const loggedUser = useSelector((state: any) => state.authUser);

  console.log('this', loggedUser.isAuthenticated);

  return (
    <Route
      {...restOfProps}
      render={(props) =>
        loggedUser.isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Redirect to="/" />
        )
      }
    />
  );
}

export default ProtectedRoute;

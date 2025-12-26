/* ================================
      Snackbar Method
   ================================ */
/* eslint-disable @typescript-eslint/no-shadow */
import React from 'react';
import { Snackbar } from '@material-ui/core';
import MuiAlert from '@material-ui/lab/Alert';

function SnackbarComponent(props: any) {
  const Alert = (props: any) => {
    return <MuiAlert elevation={6} variant="filled" {...props} />;
  };

  const handleClose = (event: any, reason: any) => {
    if (reason === 'clickaway') {
      return;
    }
    props.setSnackbar({ ...props.snackbar, isOpen: false, type: '', msg: '' });
  };

  return (
    <Snackbar
      open={props.snackbar.isOpen}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      autoHideDuration={6000}
      onClose={handleClose}
      style={{ marginTop: '100px' }}
    >
      <Alert severity={props.snackbar.type} onClose={handleClose}>
        {props.snackbar.msg}
      </Alert>
    </Snackbar>
  );
}

export default SnackbarComponent;

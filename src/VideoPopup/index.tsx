/* =========================================
      Permission popup for camera access
   ========================================= */
import React from 'react';
import '../App.global.css';
import { makeStyles } from '@material-ui/core/styles';
import Modal from '@material-ui/core/Modal';
import { Link } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  root: {
    height: 820,
    flexGrow: 1,
    minWidth: 300,
    transform: 'translateZ(0)',
    // The position fixed scoping doesn't work in IE 11.
    // Disable this demo to preserve the others.
    '@media all and (-ms-high-contrast: none)': {
      display: 'none',
    },
  },
  modal: {
    display: 'flex',
    padding: theme.spacing(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  paper: {
    width: 400,
    backgroundColor: theme.palette.background.paper,
    border: '2px solid #000',
    boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 4, 3),
  },
}));

const VideoPopup = () => {
  const classes = useStyles();
  const rootRef = React.useRef(null);
  return (
    <div>
      <div className={classes.root} ref={rootRef}>
        <Modal
          disablePortal
          disableEnforceFocus
          disableAutoFocus
          open
          aria-labelledby="server-modal-title"
          aria-describedby="server-modal-description"
          className={classes.modal}
          container={() => rootRef.current}
        >
          <div className={classes.paper}>
            <h2 id="server-modal-title">Choose actions:</h2>
            <h4>mic</h4>
            <h4>video</h4>
            <Link to="/videocall">
              <p id="server-modal-description">
                If you disable JavaScript, you will still see me.
              </p>
            </Link>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default VideoPopup;

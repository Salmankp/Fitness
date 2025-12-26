/* ================================
            Chat Module
      code commit on client req
   ================================ */

import React from 'react';
import '../App.global.css';
/* import ChatIcon from '../images/chaticon.svg';
import girlface from '../images/girlface.png';
import cross from '../images/cross.svg';
import minus from '../images/minus.svg';
import send from '../images/send.svg';
import styles from './style.module.css'; */

const Chat = () => {
  /*   const [chat, setChat] = useState(false);
  const [minimize, setMinimize] = useState(true);
  const handleChat = () => {
    setMinimize(true);
    setChat(!chat);
  }; */
  return (
    <div></div>
    /* <div className={styles.complete_bot}>
      <div className={styles._style}>
        {chat ? (
          <div
            className={minimize ? styles.inner_chat : styles.inner_chat_minimze}
          >
            <div className={styles._head}>
              <div className={styles.left_head}>
                <img src={girlface}></img>
                <p>Miranda</p>
              </div>
              <div
                className={styles.right_head}
                onClick={() => setMinimize(!minimize)}
              >
                <img src={minus}></img>
                <img src={cross} onClick={() => setChat(!chat)}></img>
              </div>
            </div>
            <div className={styles._inner_body}>
              <div className={styles.messages}>
                <div className={styles.left_message}>
                  <div className={styles.user_message}>
                    <p>this is a message from user</p>
                  </div>
                </div>
                <div className={styles.right_message}>
                  <div className={styles.bot_message}>
                    <p>this is a message from </p>
                  </div>
                </div>
                <div className={styles.right_message}>
                  <div className={styles.bot_message}>
                    <p>this is a message from </p>
                  </div>
                </div>
              </div>
              <div className={styles.chat_body_bottom}>
                <div className={styles._footer}>
                  <input type="text" placeholder="hi...."></input>
                  <img src={send}></img>
                </div>
              </div>
            </div>
          </div>
        ) : (
          ''
        )}
      </div>
      <div className={styles.} onClick={() => handleChat()}>
        <img src={ChatIcon}></img>
      </div>
    </div> */
  );
};
export default Chat;

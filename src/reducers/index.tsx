import { combineReducers } from 'redux';
import authUserReducer from './authUser';
import meetingReducer from './meeting';
import remainTimeReducer from './remainTime';

const allReducers = combineReducers({
  authUser: authUserReducer,
  meeting: meetingReducer,
  remainTime: remainTimeReducer,
});

export default allReducers;

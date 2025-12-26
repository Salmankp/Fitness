export const loggedIn = () => {
  return {
    type: 'LoginedIn',
  };
};
export const loggedOut = () => {
  return {
    type: 'LoggedOut',
  };
};
export const setMeeting = (data: any) => {
  return {
    type: 'setMeeting',
    data,
  };
};
export const unsetMeeting = () => {
  return {
    type: 'unsetMeeting',
  };
};
export const setRemainTime = (data: any) => {
  return {
    type: 'setRemainTime',
    data,
  };
};
export const unsetRemainTime = () => {
  return {
    type: 'unsetRemainTime',
  };
};

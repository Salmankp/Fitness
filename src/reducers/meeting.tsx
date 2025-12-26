const meetingReducer = (state = { data: '' }, action: any) => {
  switch (action.type) {
    case 'setMeeting':
      return (state = {
        data: action.data || '',
      });
    case 'unsetMeeting':
      return (state = {
        data: '',
      });
    default:
      return (state = {
        data: '',
      });
  }
};
export default meetingReducer;

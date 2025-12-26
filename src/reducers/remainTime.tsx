const remainTimeReducer = (state = { data: '' }, action: any) => {
  switch (action.type) {
    case 'setRemainTime':
      return (state = {
        data: action.data || '',
      });
    case 'unsetRemainTime':
      return (state = {
        data: '',
      });
    default:
      return (state = {
        data: '',
      });
  }
};
export default remainTimeReducer;

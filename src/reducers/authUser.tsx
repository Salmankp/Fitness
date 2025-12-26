const authUserReducer = (
  state = { token: '', data: '', isAuthenticated: false },
  action: any
) => {
  const data: any = sessionStorage.getItem('user');
  const userData = JSON.parse(data);
  const token = localStorage.getItem('token');
  switch (action.type) {
    case 'LoggedIn':
      return (state = {
        token: token || '',
        data: userData || '',
        isAuthenticated: true,
      });
    case 'LoggedOut':
      return (state = {
        token: '',
        data: '',
        isAuthenticated: false,
      });
    default:
      return (state = {
        token: token || '',
        data: userData || '',
        // eslint-disable-next-line no-unneeded-ternary
        isAuthenticated: userData ? true : false,
      });
  }
};
export default authUserReducer;

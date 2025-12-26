module.exports = {
  calculateTimeLeft: (
    actualDateTime: any,
    timeFormat: any = ['minutes', 'seconds']
  ) => {
    const difference = +new Date(actualDateTime) - +new Date();
    const timeLeft: any = {};
    const startdate: any = new Date(actualDateTime.getTime() - 15 * 60000);
    const enddate: any = new Date(actualDateTime.getTime() + 30 * 60000);
    const utcDateString = new Date().toUTCString();
    const now = new Date(utcDateString).getTime();
    let distance = Date.parse(enddate) - Date.parse(startdate);
    distance = now - distance;

    const beforeMeet = Date.parse(actualDateTime) - now;
    const subMinutes: any = Math.ceil(
      (beforeMeet % (1000 * 60 * 60)) / (1000 * 60)
    );
    const subHours: any = Math.abs(
      (beforeMeet % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const day: any = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (difference > 0) {
      if (timeFormat.includes('days')) {
        timeLeft.days = Math.floor(difference / (1000 * 60 * 60 * 24));
      }
      if (timeFormat.includes('hours')) {
        timeLeft.hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      }
      timeLeft.minutes = Math.floor((difference / 1000 / 60) % 60);
      timeLeft.seconds = Math.floor((difference / 1000) % 60);
      timeLeft.subMinutes = subMinutes;
      timeLeft.days = day;
    } else if (
      (difference < 0 && day < -1) ||
      subMinutes <= -30 ||
      Math.round(subHours) > 0
    ) {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      timeLeft;
    } else {
      timeLeft.hours = 0;
      timeLeft.minutes = 0;
      timeLeft.seconds = 0;
      timeLeft.subMinutes = subMinutes;
      timeLeft.days = day;
    }
    console.log('Time is: ', difference, day, timeLeft);

    return timeLeft;
  },

  calculateTimeLeft2: (
    actualDateTime: any,
    timeFormat: any = ['minutes', 'seconds']
  ) => {
    const timeLeft: any = {};
    const difference = +new Date(actualDateTime) - +new Date();

    if (difference > 0) {
      if (timeFormat.includes('days')) {
        timeLeft.days = Math.floor(difference / (1000 * 60 * 60 * 24));
      }
      if (timeFormat.includes('hours')) {
        timeLeft.hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      }
      timeLeft.minutes = Math.floor((difference / 1000 / 60) % 60);
      timeLeft.seconds = Math.floor((difference / 1000) % 60);
    }
    return timeLeft;
  },
};

import { useState } from 'react';
import moment from 'moment';

const useGetFilterOnDate = () => {
  const [filterOnDate, setFilterOnDate] = useState([
    {
      value: `Today (${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      label: 'Today(Mar 28)',
    },
    {
      value: `Yesterday (${moment(new Date()).subtract(1, 'days').format('MMM DD')})`,
      disabled: false,
      label: 'Yesterday(Mar 27)',
    },
    {
      value: `This Week  (${moment(new Date()).format('MMM DD')} - ${moment(new Date()).add(1, 'week').format('MMM DD')})`,
      disabled: false,
      label: 'This Week(Mar 25- Mar 31)',
    },
    {
      value: `Last Week (${moment(new Date()).subtract(1, 'week').format('MMM DD')} - ${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      label: 'Last Week(Mar 18- Mar 24)',
    },
    {
      value: `Last two Weeks (${moment(new Date()).subtract(2, 'week').format('MMM DD')} - ${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      label: 'Last two Weeks(Mar 11- Mar 23)',
    },
    {
      value: `${moment(new Date()).format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'March 2024',
    },
    {
      value: `${moment(new Date()).add(1, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'February 2024',
    },
    {
      value: `${moment(new Date()).add(2, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'February 2024',
    },
    {
      value: `${moment(new Date()).add(3, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'February 2024',
    },
    {
      value: `${moment(new Date()).add(4, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'February 2024',
    },
    {
      value: `${moment(new Date()).add(5, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      label: 'February 2024',
    },
    {
      value: 'Custom Time Period',
      disabled: false,
      label: 'TCustom Time Period',
    },
  ]);
  return [filterOnDate, setFilterOnDate];
};

export default useGetFilterOnDate;

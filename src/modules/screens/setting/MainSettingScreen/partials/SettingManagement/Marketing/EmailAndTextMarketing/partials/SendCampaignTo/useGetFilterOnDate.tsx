import { useState } from 'react';
import moment from 'moment';

const useGetFilterOnDate = () => {
  const [filterOnDate, setFilterOnDate] = useState([
    {
      value: `Today (${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      isoValue: moment(new Date()).format('YYYY-M-D'),
    },
    {
      value: `Yesterday (${moment(new Date()).subtract(1, 'days').format('MMM DD')})`,
      disabled: false,
      isoValue: moment(new Date()).subtract(1, 'days').format('YYYY-M-D'),
    },
    {
      value: `This Week  (${moment(new Date()).format('MMM DD')} - ${moment(new Date()).add(1, 'week').format('MMM DD')})`,
      disabled: false,
      isoValue: moment(new Date()).format('YYYY-M-D'),
    },
    {
      value: `Last Week (${moment(new Date()).subtract(1, 'week').format('MMM DD')} - ${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      isoValue: moment(new Date()).subtract(1, 'week').format('YYYY-M-D'),
    },
    {
      value: `Last two Weeks (${moment(new Date()).subtract(2, 'week').format('MMM DD')} - ${moment(new Date()).format('MMM DD')})`,
      disabled: false,
      isoValue: moment(new Date()).subtract(2, 'week').format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).add(1, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).add(1, 'month').format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).add(2, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).add(2, 'month').format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).add(3, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).add(3, 'month').format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).add(4, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).add(4, 'month').format('YYYY-M-D'),
    },
    {
      value: `${moment(new Date()).add(5, 'month').format('MMM')} ${moment(new Date()).format('YYYY')}`,
      disabled: false,
      isoValue: moment(new Date()).add(5, 'month').format('YYYY-M-D'),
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

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArrowDownIcon from '@mui/icons-material/ArrowDropDown';
import { Select } from '@mui/material';
import { useGetTodos } from 'apis/Dashboard/DashboardApi';
import dayjs from 'dayjs';

import { Box, Divider, MenuItem, Subtitle2 } from '@flyksoft/design';

import { TodoListCard } from './TodoListCard';

export const DashboardTodoList = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState<{
    startDate: string;
    endDate?: string;
    page?: number;
    itemCount?: number;
  }>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
    endDate: dayjs(new Date().getTime() - 30 * 24 * 60 * 60 * 1000).format(
      'YYYY-MM-DD'
    ),
  });
  const { data } = useGetTodos(query.startDate, query.endDate);

  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { lg: 4, xs: 2 },
        pt: { lg: 4, xs: 3 },
        pb: 5,
        flex: 1,
        height: { lg: '687px', xs: '610px' },
        overflow: 'auto',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 4,
        }}
      >
        <Subtitle2 sx={{ color: (theme) => theme.palette.primary.main }}>
          {t('To-Do-List')}
        </Subtitle2>
        <Select
          IconComponent={ArrowDownIcon}
          defaultValue={'Month'}
          onChange={(e) => {
            alert(e.target.value);
            if (e.target.value === 'Month') {
              setQuery({
                ...query,
                endDate: dayjs(
                  new Date().getTime() - 30 * 24 * 60 * 60 * 1000
                ).format('YYYY-MM-DD'),
              });
            } else if (e.target.value === 'Week') {
              setQuery({
                ...query,
                endDate: dayjs(
                  new Date().getTime() - 7 * 24 * 60 * 60 * 1000
                ).format('YYYY-MM-DD'),
              });
            }
          }}
          sx={{
            height: '32px',
            width: '98px',
            color: (theme) => theme.palette.primary.main,
            fontWeight: '500',
            fontSize: '15px',
            border: 'none',
            '& svg path': {
              fill: (theme) => theme.palette.primary.main,
            },
          }}
        >
          {[
            {
              value: 'Month',
              label: t('Month'),
            },
            {
              value: 'Week',
              label: t('Week'),
            },
          ].map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </Box>
      <Divider
        sx={{
          color: (theme) => theme.palette.grey[300],
          borderWidth: '2px',
        }}
      />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          pt: 2.4,
        }}
      >
        {data?.results.map((item) => {
          console.log(item.date, dayjs(item.date).get('D'), dayjs(item.date));
          return (
            <TodoListCard
              day={dayjs(item.date).get('D')}
              month={String(dayjs(item.date).get('M'))}
              title={item.description}
              status={item.status}
            />
          );
        })}

        {/* <TodoListCard
          day={7}
          month='Nov'
          title='Interview with a new employee'
          status='Today'
        />

        <TodoListCard
          day={8}
          month='Nov'
          title='Checking financial accounts'
          status='Today'
        />

        <TodoListCard
          day={9}
          month='Nov'
          title='Checking financial accounts'
          status='Today'
        />

        <TodoListCard
          day={10}
          month='Nov'
          title='Checking financial accounts'
          status='Upcoming'
        />

        <TodoListCard
          day={11}
          month='Nov'
          title='Cleaning the massage room'
          status='Upcoming'
        /> */}
      </Box>
    </Box>
  );
};

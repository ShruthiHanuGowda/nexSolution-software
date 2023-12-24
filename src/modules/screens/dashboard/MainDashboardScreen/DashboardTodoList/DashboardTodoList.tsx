import ArrowDownIcon from '@mui/icons-material/ArrowDropDown';

import { Box, Divider, MenuItem, Select, Subtitle2 } from '@flyksoft/design';

import { TodoListCard } from './TodoListCard';

export const DashboardTodoList = () => {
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
          To-Do-List
        </Subtitle2>
        <Select
          IconComponent={ArrowDownIcon}
          defaultValue={'Month'}
          sx={{
            borderRadius: (theme) => theme.spacing(1),
            height: '32px',
            minWidth: '98px',
            px: 2,
            py: 1,
            color: (theme) => theme.palette.primary.main,
            fontWeight: '500',
            fontSize: '15px',
            '.MuiOutlinedInput-notchedOutline': {
              border: '1px solid transparent',
            },
            '& svg path': {
              fill: (theme) => theme.palette.primary.main,
            },
          }}
        >
          {[
            {
              value: 'Month',
              label: 'Month',
            },
            {
              value: 'Week',
              label: 'Week',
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
        <TodoListCard
          day={5}
          month='Nov'
          title='Cleaning the massage room'
          status='done'
        />
        <TodoListCard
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
        />
      </Box>
    </Box>
  );
};

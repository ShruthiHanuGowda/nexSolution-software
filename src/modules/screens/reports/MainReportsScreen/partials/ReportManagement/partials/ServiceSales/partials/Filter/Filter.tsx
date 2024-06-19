import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Body2, Box, Button, Grid } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';

import dayjs from 'dayjs';
import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';

interface FilterProps {
  filterValue: Dispatch<SetStateAction<any>>;
}

export const Filter: FunctionComponent<FilterProps> = (props) => {
  const theme = useTheme();
  const [date, setDate] = useState(String(dayjs(new Date()).format('LL')));
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef();


  return (
    <Grid
      container
      p={2}
      lg={12}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      direction='row'
      mt={4}
      mb={2}
      gap={2}
    >
      <Grid lg={4}>
        <Box ref={boxRef}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Date
          </Body2>
          <Select
            onChange={(value: any) => {
              setDate(value);
            }}
            value={dayjs(date).format('LL')}
            fullWidth
          >
            {[
              {
                value: `${dayjs(new Date()).format('LL')}`,
                lable: `Today(${dayjs(new Date()).format('LL')})`,
              },

              {
                value: `${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('LL')}`,
                lable: `Yesterday(${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('LL')})`,
              },

              {
                value: 'Custom Time Period',
                lable: 'Custom Time Period',
              },
            ].map((i) => (
              <MenuItem
                value={i.value}
                onClick={() => {
                  i.value === 'Custom Time Period' && setShowFilter(true);
                }}
              >
                {i.lable}
              </MenuItem>
            ))}
          </Select>
          {showFilter && (
            <DateMenu
              handleClose={() => setShowFilter(false)}
              boxRef={boxRef}
              menueId='my secondary id'
              startDate={startDate}
              handleStartDate={(val) => setStartDate(val)}
              endData={endDate}
              handleEndData={(val) => setEndDate(val)}
            />
          )}
        </Box>
      </Grid>

      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <Button
          variant='contained'
          size='small'
          onClick={() => {
            props.filterValue({
              startDate: date === 'Custom Time Period' ? startDate : date,
              endDate: date === 'Custom Time Period' ? endDate : null,
            });
          }}
        >
          Generate
        </Button>
      </Grid>
    </Grid>
  );
};

import MenuItem from '@mui/material/MenuItem';
import { styled, useTheme } from '@mui/system';
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useRef,
  useState
} from 'react';

import { Body2, Box, Button, Grid } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';

import { DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';

interface FilterProps {
  filterValue: Dispatch<SetStateAction<any>>;
  singleDate?: boolean
}
const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
    border: 'none',
    boxShadow: 'none'
  }
});

export const Filter: FunctionComponent<FilterProps> = (props) => {
  const theme = useTheme();
  const [date, setDate] = useState(String(dayjs(new Date())));
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef();

  // alert(date)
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

          {props.singleDate ?
            <>
              <StyledDatePicker
                value={dayjs(date)}
                format='DD-MM-YYYY'
                onChange={(dateSelect: any) => {
                  if (dateSelect && dayjs(dateSelect).isValid()) {
                    setDate(String(dayjs(dateSelect).format('YYYY-MM-DD')));
                  }
                }}
              />
            </> :
            <>
              <Select
                onChange={(value: any) => {
                  setDate(value);
                }}
                value={dayjs(date).format('DD-MM-YYYY')}
                fullWidth
              >
                {[
                  {
                    value: `${dayjs(new Date()).format('YYYY-MM-DD')}`,
                    lable: `Today(${dayjs(new Date()).format('DD-MM-YYYY')})`,
                    selectd: true,
                  },

                  {
                    value: `${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('YYYY-MM-DD')}`,
                    lable: `Yesterday(${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('DD-MM-YYYY')})`,
                    selectd: false,

                  },

                  {
                    value: 'Custom Time Period',
                    lable: 'Custom Time Period',
                    selectd: false,

                  },
                ].map((i) => (
                  <MenuItem
                    value={i.value}
                    selected={i.selectd}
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
            </>
          }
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
            if (props.singleDate) {
              props.filterValue({
                date: date
              });
            } else {
              props.filterValue({
                startDate: date === 'Custom Time Period' ? startDate : date,
                endDate: date === 'Custom Time Period' ? endDate : null,
              });
            }

          }}
        >
          Generate
        </Button>
      </Grid>
    </Grid>
  );
};

import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { MenuItem, Select } from '@mui/material';
import { styled } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';

import { Body2, Box, Button, Grid } from '@flyksoft/design';

import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';

interface FilterProps {
  filterValue: Dispatch<SetStateAction<any>>;
  singleDate?: boolean;
}
const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
    border: 'none',
    boxShadow: 'none',
  },
});

export const Filter: FunctionComponent<FilterProps> = (props) => {
  const [date, setDate] = useState<{
    startDate: string;
    endDate: string | null;
  }>({
    startDate: String(dayjs(new Date()).format('YYYY-MM-DD')),
    endDate: null,
  });
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef();
  const datePicker = useRef<HTMLDivElement | null>(null);
  const { t } = useTranslation();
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
            {t('Date')}
          </Body2>

          {props.singleDate ? (
            <>
              <StyledDatePicker
                value={dayjs(date.startDate)}
                format='DD-MM-YYYY'
                onChange={(dateSelect: any) => {
                  if (dateSelect && dayjs(dateSelect).isValid()) {
                    setDate({
                      startDate: String(dayjs(dateSelect).format('YYYY-MM-DD')),
                      endDate: null,
                    });
                  }
                }}
              />
            </>
          ) : (
            <>
              <Select
                onChange={(value: any) => {
                  // alert(value)
                  setDate({ startDate: value.target.value, endDate: null });
                }}
                ref={datePicker}
                value={`${date.startDate}${date.endDate && date.endDate}`}
                fullWidth
                sx={{ minWidth: '300px' }}
              >
                {/* */}
                <MenuItem
                  sx={{ display: 'none' }}
                  value={date.startDate + date.endDate}
                >{`${String(dayjs(date.startDate).format('YYYY-MM-DD')) + String(date.endDate ? ' to ' + dayjs(date.endDate).format('YYYY-MM-DD') : '')}`}</MenuItem>

                {[
                  {
                    value: `${String(dayjs(new Date()).format('YYYY-MM-DD'))}`,
                    lable: `Today(${dayjs(new Date()).format('DD-MM-YYYY')})`,
                  },

                  {
                    value: `${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('YYYY-MM-DD')}`,
                    lable: `Yesterday(${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('DD-MM-YYYY')})`,
                  },

                  {
                    // value: `${(startDate !== '' && endDate !== '') ? 'Custom Time : ' + String(dayjs(startDate).format('YYYY-MM-DD') + ' to ' + dayjs(endDate).format('YYYY-MM-DD')) : 'Custom Time Period'}`,
                    lable: 'Custom Time Period',
                    value: 'Custom Time Period',
                  },
                ].map((i) => (
                  <MenuItem
                    value={i.value}
                    onClick={() => {
                      i.value.startsWith('Custom Time') && setShowFilter(true);
                    }}
                  >
                    {i.lable}
                  </MenuItem>
                ))}
              </Select>

              {showFilter && (
                <DateMenu
                  handleClose={() => {
                    setShowFilter(false);
                  }}
                  boxRef={boxRef}
                  menueId='my secondary id'
                  startDate={date.startDate}
                  handleStartDate={(val) => {
                    console.log(val), setDate({ ...date, startDate: val });
                  }}
                  endData={date.endDate ? date.endDate : ''}
                  handleEndData={(val) => {
                    console.log(val);
                    setDate({ ...date, endDate: val });
                    setShowFilter(false);
                  }}
                />
              )}

              {/* <Select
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
              )} */}
            </>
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
            if (props.singleDate) {
              props.filterValue({
                date: date.startDate,
              });
            } else {
              props.filterValue({
                startDate: date.startDate,
                endDate: date.endDate,
              });
            }
          }}
        >
          {t('Generate')}
        </Button>
      </Grid>
    </Grid>
  );
};

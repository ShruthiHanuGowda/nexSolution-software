import { useEffect, useState } from 'react';
import {
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  styled,
  Switch,
  TextField,
} from '@mui/material';
import { ArrowDropDownIcon, DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { useAtom } from 'jotai';

import { Body2, Box } from '@flyksoft/design/components';
import { AddSquare, CalenderSvg, TrashSvg } from '@flyksoft/icons/svg';
import { TimeSvg } from '@flyksoft/icons/svg/common/TimeSvg';

import { waitlistFilterAtom } from '../../WaitListDrawer';

export const RequestedTimes = () => {
  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

  const [requestedDates, setRequestedDates] = useState([]);

  const addRequestedDate = () => {
    // Add a new date object to the requestedDates array
    setRequestedDates([...requestedDates, { date: null, times: null }]);
  };

  const updateRequestedDate = (index, date, times) => {
    // Update the date and times of the specified index
    setRequestedDates(
      requestedDates.map((item, i) => (i === index ? { date, times } : item))
    );
  };

  const deleteRequestDate = (index) => {
    // Create a new array that excludes the date at the specified index
    setRequestedDates(requestedDates.filter((_, i) => i !== index));
  };

  useEffect(() => {
    setWaitlistFilter((prevFilter) => ({
      ...prevFilter,
      requestDates: requestedDates,
    }));
  }, [requestedDates]);

  return (
    <Box
      sx={{
        p: 3,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {requestedDates.map((requestedDate, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 6,
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalenderSvg sx={{ width: '18px' }} />
                <StyledDatePicker
                  components={{
                    OpenPickerIcon: () => <ArrowDropDownIcon />,
                  }}
                  onChange={(date) =>
                    updateRequestedDate(
                      index,
                      dayjs(date).format('YYYY-MM-DD'),
                      requestedDate.times
                    )
                  }
                  renderInput={(params) => <TextField {...params} />}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <TimeSvg sx={{ mr: 2, width: '18px' }} />
                  <FormControl
                    variant='standard'
                    sx={{
                      m: 1,
                      minWidth: 120,
                      mb: 3,
                      '& .MuiInputBase-root': {
                        border: 'unset',
                      },
                      '& .MuiInputBase-root:hover': {
                        border: 'unset',
                      },
                      '& .MuiSelect-root:hover': {
                        border: 'unset',
                      },
                      '& .MuiInput-input:focus': {
                        backgroundColor: 'unset',
                      },
                    }}
                  >
                    <Select
                      labelId='demo-simple-select-standard-label'
                      id='demo-simple-select-standard'
                      onChange={(e) => {
                        updateRequestedDate(index, requestedDate.date, [
                          e.target.value,
                        ]);
                      }}
                    >
                      <MenuItem value=''>{/* <em>None</em> */}</MenuItem>
                      <MenuItem value='morning'>morning</MenuItem>
                      <MenuItem value='afternoon'>afternoon</MenuItem>
                      <MenuItem value='evening'>evening</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </Box>
            <TrashSvg fill='#808080' onClick={() => deleteRequestDate(index)} />
          </Box>
        ))}
        {!waitlistFilter.soonAsPossible && (
          <Box display='flex' flexDirection='row' onClick={addRequestedDate}>
            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
            >
              Add Requested Date
            </Body2>
          </Box>
        )}
        {requestedDates?.length === 0 && (
          <FormControlLabel
            sx={{
              alignContent: 'center',
              '&.MuiFormControlLabel-root': {
                color: '#5546A0',
              },
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={
              <Switch
                size='medium'
                checked={waitlistFilter.soonAsPossible}
                onChange={() =>
                  setWaitlistFilter((prevFilter) => ({
                    ...prevFilter,
                    soonAsPossible: !prevFilter.soonAsPossible,
                  }))
                }
              />
            }
            label='as soon as possible'
          />
        )}
      </Box>
    </Box>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    border: 0,
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-root input': {
    padding: '8px 14px',
    width: '106px',
  },
  '& .MuiButtonBase-root': {
    padding: '3px',
    border: 0,
    boxShadow: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
});

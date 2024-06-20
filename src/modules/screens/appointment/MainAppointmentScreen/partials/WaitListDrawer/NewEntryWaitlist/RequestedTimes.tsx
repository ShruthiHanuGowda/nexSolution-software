import { useEffect, useState } from 'react';
import {
  Checkbox,
  FormControl,
  ListItemText,
  MenuItem,
  Select,
  styled,
  TextField,
} from '@mui/material';
import { ArrowDropDownIcon, DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { useAtom } from 'jotai';

import { Body2, Box } from '@flyksoft/design/components';
import { CalenderSvg, TrashSvg } from '@flyksoft/icons/svg';
import { TimeSvg } from '@flyksoft/icons/svg/common/TimeSvg';

import { waitlistFilterAtom } from '../../WaitListDrawer';

export const RequestedTimes = () => {
  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

  const [requestedDates, setRequestedDates] = useState([
    {
      date: null,
      times: null,
    },
  ]);
  console.log('requestedDates', requestedDates, waitlistFilter);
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

  const displayOptions = [
    'Morning (6am -12am)',
    'Afternoon (12am - 5pm)',
    'Evening (5pm - 10pm)',
  ];
  const valueOptions = ['morning', 'afternoon', 'evening'];
  return (
    <Box
      sx={{
        p: 3,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {requestedDates.map((requestedDate, index) => (
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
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
                        '& .MuiInput-underline:before': {
                          borderBottom: 'unset',
                        },
                        '& .MuiInput-underline:hover:before': {
                          borderBottom: 'unset',
                        },
                      }}
                    >
                      <Select
                        multiple
                        value={
                          requestedDate.times?.length > 0
                            ? requestedDate.times
                            : ['Select time']
                        }
                        labelId='demo-simple-select-standard-label'
                        id='demo-simple-select-standard'
                        placeholder='Select time'
                        onChange={(e) => {
                          const newValues = e.target.value.filter(
                            (value) => value !== 'Select time'
                          );
                          updateRequestedDate(
                            index,
                            requestedDate.date,
                            newValues
                          );
                        }}
                        renderValue={(selected) =>
                          selected.length > 0
                            ? selected.join(', ')
                            : 'Select time'
                        }
                      >
                        {displayOptions.map((option, i) => (
                          <MenuItem key={option} value={valueOptions[i]}>
                            <Checkbox
                              checked={requestedDate.times?.includes(
                                valueOptions[i]
                              )}
                            />
                            <ListItemText primary={option} />
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
              </Box>
              <TrashSvg
                fill='#808080'
                onClick={() => deleteRequestDate(index)}
                sx={{ width: '20px', height: '20px', mt: 1 }}
                sx={{
                  width: '20px',
                  height: '20px',
                }}
              />
            </Box>
            {requestedDates?.length - 1 !== index && (
              <Body2 fontSize={14} color='#808080' sx={{ py: 2 }}>
                Or
              </Body2>
            )}
          </Box>
        ))}
        {!waitlistFilter.soonAsPossible && (
          <Box display='flex' flexDirection='row' onClick={addRequestedDate}>
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
                pt: 1,
              }}
            >
              Add alternative date
            </Body2>
          </Box>
        )}
        {/* {requestedDates?.length === 0 && (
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
        )} */}
        <Body2
          display='flex'
          sx={{
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
            pt: 1,
          }}
        >
          or as soon as possible
        </Body2>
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

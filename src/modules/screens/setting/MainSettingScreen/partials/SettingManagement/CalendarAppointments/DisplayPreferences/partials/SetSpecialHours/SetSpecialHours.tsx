import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { FormLabel, Skeleton, styled, Switch } from '@mui/material';
import { useTheme } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import {
  useEditSpecialHours,
  useGetBranchDisplayPreferencesQuery,
} from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';
import dayjs from 'dayjs';
import moment from 'moment';
import { ISpecialHours } from 'types/Setting/CalendarAndAppointments/CalendarAndAppointments';

import { MenuItem, Select } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';

const HoursOption = [
  { value: '9:00:00', lable: '9:00 AM' },
  { value: '10:00:00', lable: '10:00 AM' },
  { value: '11:00:00', lable: '11:00 AM' },
  { value: '12:00:00', lable: '12:00 PM' },
  { value: '13:00:00', lable: '13:00 PM' },
  { value: '14:00:00', lable: '14:00 PM' },
  { value: '15:00:00', lable: '15:00 PM' },
  { value: '16:00:00', lable: '16:00 PM' },
  { value: '17:00:00', lable: '17:00 PM' },
  { value: '18:00:00', lable: '18:00 PM' },
  { value: '19:00:00', lable: '19:00 PM' },
];

interface ISetSpecialHoursProps {}

export const SetSpecialHours: React.FC<ISetSpecialHoursProps> = (props) => {
  const theme = useTheme();
  const [specialHours, setSpecialHours] = useState<ISpecialHours[]>([]);
  const navigate = useNavigate();
  const { handleEditSpecialHours, isLoading, isSuccess } =
    useEditSpecialHours();
  const {
    data: displayPreferences,
    isLoading: displayPerferencesLoading,
    isError,
  } = useGetBranchDisplayPreferencesQuery();

  const submitHandleSpecialHours = async () => {
    await handleEditSpecialHours({ specialHours: specialHours });
  };

  useEffect(() => {
    if (displayPreferences) {
      setSpecialHours(displayPreferences?.specialHours);
    }
  }, [displayPreferences]);

  const handleEndAtChange = (value: string, index: number) => {
    setSpecialHours((prevState) => {
      return prevState.map((hour, hIndex) => {
        if (hIndex === index) {
          return {
            ...hour,
            endAt: value,
          };
        } else {
          return hour;
        }
      });
    });
  };

  const handleStartAtChange = (value: string, index: number) => {
    setSpecialHours((prevState) => {
      return prevState.map((hour, hIndex) => {
        if (hIndex === index) {
          return {
            ...hour,
            startAt: value,
          };
        } else {
          return hour;
        }
      });
    });
  };

  const handleIsOpenChange = (index: number) => {
    setSpecialHours((prevState) => {
      return prevState.map((hour, hIndex) => {
        if (hIndex === index) {
          return {
            ...hour,
            isOpen: !hour.isOpen,
          };
        } else {
          return hour;
        }
      });
    });
  };

  const handleAddDate = () => {
    setSpecialHours((prevState) => {
      return [
        ...prevState,
        {
          id: prevState.length + 1,
          isOpen: true,
          date: '',
          startAt: '9:00:00',
          endAt: '9:00:00',
        },
      ];
    });
  };

  const handleDeleteSpecial = (selIndex: number) => {
    setSpecialHours((prevState) => {
      return prevState.filter((spec, index) => {
        return index !== selIndex;
      });
    });
  };

  const handleChangeDate = (selIndex: number, value: string) => {
    setSpecialHours((prevState) => {
      return prevState.map((hour, index) => {
        if (index === selIndex) {
          return {
            ...hour,
            date: value,
          };
        } else {
          return hour;
        }
      });
    });
  };

  return (
    <Grid
      item
      p={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '750px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={2}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Set Special Hours
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Configure special hours of operation for this location.
        </Body2>
      </Grid>
      <Grid container direction={'column'}>
        {displayPerferencesLoading ? (
          <Skeleton />
        ) : (
          <Box>
            {specialHours?.map((vHour: ISpecialHours, index: number) => (
              <Grid
                mt={2}
                item
                container
                alignItems={'center'}
                justifyContent={'space-between'}
                key={index}
              >
                <Grid item lg={3}>
                  <StyledDatePicker
                    value={dayjs(vHour.date)}
                    id='birthday'
                    onChange={(date) => {
                      if (date && dayjs(date).isValid()) {
                        handleChangeDate(index, date);
                      }
                    }}
                  />
                </Grid>
                <Grid
                  lg={2}
                  item
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  direction={'row'}
                >
                  <Body2 fontSize={16} fontWeight={600}>
                    Open
                  </Body2>
                  <Switch
                    checked={vHour.isOpen}
                    onChange={() => handleIsOpenChange(index)}
                  />{' '}
                </Grid>
                <Grid
                  lg={5}
                  item
                  container
                  alignItems={'center'}
                  justifyContent={'space-between'}
                >
                  <Grid lg={5.5}>
                    <FormLabel
                      sx={{
                        marginBottom: '1rem',
                        color: 'black',
                        fontWeight: 500,
                        fontSize: '14px',
                      }}
                    ></FormLabel>
                    <Select
                      sx={{
                        marginRight: '1rem',
                        marginTop: '.4rem',
                      }}
                      onChange={(e) => handleStartAtChange(e, index)}
                      value={moment(vHour.startAt, 'HH:mm:ss').format(
                        'hh:mm A'
                      )}
                      fullWidth
                    >
                      {HoursOption.map((i) => (
                        <MenuItem value={i.value}>{i.lable}</MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid lg={0.5}>
                    <Body2>to</Body2>
                  </Grid>
                  <Grid lg={5.5}>
                    <FormLabel
                      sx={{
                        marginBottom: '1rem',
                        marginTop: '.4rem',
                        color: 'black',
                        fontWeight: 500,
                        fontSize: '14px',
                      }}
                    ></FormLabel>
                    <Select
                      sx={{
                        marginTop: '.4rem',
                      }}
                      value={moment(vHour.endAt, 'HH:mm:ss').format('hh:mm A')}
                      onChange={(e) => handleEndAtChange(e, index)}
                      fullWidth
                    >
                      {HoursOption.map((i) => (
                        <MenuItem value={i.value}>{i.lable}</MenuItem>
                      ))}
                    </Select>
                  </Grid>
                </Grid>

                <Grid
                  item
                  lg={1}
                  sx={{ display: 'flex' }}
                  justifyContent='flex-end'
                  alignItems='center'
                >
                  <DeleteSvg onClick={() => handleDeleteSpecial(index)} />
                </Grid>
              </Grid>
            ))}
            <Box mt={2} sx={{ cursor: 'pointer' }}>
              <ClickText
                ClickIcon={
                  <AddSquare
                    style={{
                      width: '25px',
                      height: '25px',
                      cursor: 'pointer',
                    }}
                  />
                }
                onClick={() => handleAddDate()}
                text={'Add Date'}
              />
            </Box>
          </Box>
        )}
        <Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              disabled={isLoading || displayPerferencesLoading}
              onClick={() => submitHandleSpecialHours()}
            >
              Save
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Grid>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});

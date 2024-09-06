import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { useAtom } from 'jotai';
import moment from 'moment';
import { useState } from 'react';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';

import { campaignFilterAtom } from '../../../EmailAndTextMarketing/EmailAndTextMarketing';

export const SendCampaignTime = () => {
  const theme = useTheme();
  const [advancedOpt, setAdvancedOpt] = useState<boolean>(false);
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);

  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        sendType: event.target.value,
      };
    });
  }
  const [days, setDays] = useState([
    {
      label: `${moment(new Date()).format('MMM DD')}`,
      value: moment(new Date()).format('YYYY-MM-DD'),
    },
    {
      label: `${moment(new Date()).add(1, 'day').format('MMM DD')}`,
      value: moment(new Date()).add(1, 'day').format('YYYY-MM-DD'),
    },
    {
      label: `${moment(new Date()).add(2, 'day').format('MMM DD')}`,
      value: moment(new Date()).add(2, 'day').format('YYYY-MM-DD'),
    },
    {
      label: `${moment(new Date()).add(3, 'day').format('MMM DD')}`,
      value: moment(new Date()).add(3, 'day').format('YYYY-MM-DD'),
    },
  ]);
  const timeArray = [
    { value: '1:00 AM', lable: '1:00 AM' },
    { value: '2:00 AM', lable: '2:00 AM' },
    { value: '3:00 AM', lable: '3:00 AM' },
    { value: '4:00 AM', lable: '4:00 AM' },
    { value: '5:00 AM', lable: '5:00 AM' },
    { value: '6:00 AM', lable: '6:00 AM' },
    { value: '7:00 AM', lable: '7:00 AM' },
    { value: '8:00 AM', lable: '8:00 AM' },
    { value: '9:00 AM', lable: '9:00 AM' },
    { value: '10:00 AM', lable: '10:00 AM' },
    { value: '11:00 AM', lable: '11:00 AM' },
    { value: '12:00 PM', lable: '12:00 PM' },
    { value: '1:00 PM', lable: '1:00 PM' },
    { value: '2:00 PM', lable: '2:00 PM' },
    { value: '3:00 PM', lable: '3:00 PM' },
    { value: '4:00 PM', lable: '4:00 PM' },
    { value: '5:00 PM', lable: '5:00 PM' },
    { value: '6:00 PM', lable: '6:00 PM' },
    { value: '7:00 PM', lable: '7:00 PM' },
    { value: '8:00 PM', lable: '8:00 PM' },
    { value: '9:00 PM', lable: '9:00 PM' },
    { value: '10:00 PM', lable: '10:00 PM' },
    { value: '11:00 PM', lable: '11:00 PM' },
    { value: '12:00 AM', lable: '12:00 AM' },
  ];

  const handleDayChange = (day: string) => {
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        schedule: {
          date: day,
          time: campaignFilter.schedule.time,
        },
      };
    });
  };

  const handleTimeChange = (time: string) => {
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        schedule: {
          date: campaignFilter.schedule.date,
          time: moment(time, 'h:mm A ').format('HH:mm:ss'),
        },
      };
    });
  };

  return (
    <>
      <Grid
        item
        p={2}
        mb={2}
        lg={11}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
        }}
        direction='column'
        mt={2}
      >
        <Grid mt={3} container direction='column'>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            fontSize={14}
            mb={1}
          >
            When do you want to send this campaign?
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={campaignFilter.sendType}
            onChange={handleIncDecRadioChange}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              '.MuiFormControlLabel-root': {
                marginRight: 0,
                marginLeft: 0,
              },
            }}
          >
            <FormControlLabel
              value={'immediately'}
              control={<Radio />}
              label='Immediately'
            />
            <Body2
              ml={4.5}
              mb={4}
              fontWeight={500}
              fontSize={13}
              sx={{
                color: '#808080',
              }}
            >
              The campaign will be sent immediately
            </Body2>
            <FormControlLabel
              value={'later'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
              }}
              label='Later'
            />

            <Body2
              ml={4.5}
              mb={4}
              fontWeight={500}
              fontSize={13}
              sx={{
                color: '#808080',
              }}
            >
              Schedule the campaign to send at a later date and time
            </Body2>
            {campaignFilter.sendType === 'later' ? (
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Box
                  ml={4}
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                  }}
                >
                  <Body2
                    fontSize={14}
                    fontWeight={500}
                    sx={{
                      color: '#808080',
                    }}
                  >
                    Date
                  </Body2>
                  <Select
                    sx={{ marginLeft: '2rem', border: 'none' }}
                    value={
                      moment(
                        campaignFilter?.schedule?.date,
                      ).format('YYYY-MM-DD')
                    }
                    onChange={(value) => handleDayChange(value)}
                  >
                    {days.map((i) => (
                      <MenuItem value={i.value}>{i.label}</MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box
                  my={2}
                  ml={4}
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                  }}
                >
                  <Body2
                    fontSize={14}
                    fontWeight={500}
                    sx={{
                      color: '#808080',
                    }}
                  >
                    Time
                  </Body2>
                  <Select
                    sx={{ marginLeft: '2rem', border: 'none' }}
                    value={moment(
                      campaignFilter?.schedule?.time,
                      'HH:mm:ss  '
                    ).format('h:mm A')}
                    onChange={(value) => handleTimeChange(value)}
                  >
                    {timeArray.map((i) => (
                      <MenuItem value={i.value}>{i.lable}</MenuItem>
                    ))}
                  </Select>
                </Box>
              </Box>
            ) : null}
          </RadioGroup>
        </Grid>
        <Grid item ml={4}>
          <Body2 fontWeight={500} fontSize={13}>
            To send or schedule a campaign a contact email needs to be added to
            your location settings.
          </Body2>
        </Grid>
        <Grid item mt={2} ml={4}>
          {!advancedOpt ? (
            <Body2
              onClick={() => console.log('sdf')}
              fontSize={13}
              fontWeight={500}
              sx={{
                color: '#5546A0',
                cursort: 'pointer',
              }}
            >
              Go to setting
            </Body2>
          ) : (
            <>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Subject line
              </Body2>
              <InputText
                value={''}
                onChange={(e) => console.log('ho')}
                size='small'
                placeholder='Enter a subject line'
              />
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                The text will appear in the email preview after the subject
                line.
              </Body2>
            </>
          )}
        </Grid>
      </Grid>
    </>
  );
};

import { useState } from 'react';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { useAtom } from 'jotai';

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
  const [sendTo, setSendTo] = useState('');
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);

  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSendTo((event.target as HTMLInputElement).value);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        sendType: event.target.value,
      };
    });
  }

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
            value={sendTo}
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
            {sendTo === 'later' ? (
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
                    value={'January 6, 2024'}
                    onChange={(value) => console.log('')}
                  >
                    {[
                      { value: 'January 7, 2024', lable: 'January 7, 2024' },
                      { value: 'January 8, 2024', lable: 'January 8, 2024' },
                      { value: 'January 9, 2024', lable: 'January 9, 2024' },
                    ].map((i) => (
                      <MenuItem value={i.value}>{i.lable}</MenuItem>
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
                    value={'10:00 PM'}
                    onChange={(value) => console.log('')}
                  >
                    {[
                      { value: '10:00 PM', lable: '10:00 PM' },
                      { value: '11:00 PM', lable: '11:00 PM' },
                      { value: '12:00 PM', lable: '12:00 PM' },
                    ].map((i) => (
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

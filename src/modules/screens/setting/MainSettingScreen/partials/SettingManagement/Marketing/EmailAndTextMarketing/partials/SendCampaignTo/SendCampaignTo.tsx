import React, { useState, useRef } from 'react';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import RadioGroup from '@mui/material/RadioGroup';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import {
  FormControlLabel,
} from '@flyksoft/design/components/importer';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { SelectFilterCampaign } from './SelectFilterCampaign/SelectFilterCampaign';
import { WithServiceSelect } from './WithServiceSelect/WithServiceSelect';
export const SendCampaignTo = () => {
  const theme = useTheme();
  const [sendTo, setSendTo] = useState('allcustomer');
  const [showFilter, setShowFilter] = useState(false);
  const [filterValue, setFilterValue] = useState('');
  const boxRef = useRef(null)
  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSendTo((event.target as HTMLInputElement).value);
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
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={500} fontSize={14}>
            Send campaign to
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
              value={'allcustomers'}
              control={<Radio />}
              label='All customers'
              onChange={handleIncDecRadioChange}
            />
            <Body2 ml={4.5} mb={4} fontWeight={500} fontSize={13} sx={{
              color: '#808080'
            }}>
              Send campaign to all customers subscribed to your mailing list
            </Body2>
            <FormControlLabel
              value={'basefilter'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                }
              }}
              label='only certain customer based on filters'
              onChange={handleIncDecRadioChange}
            />
            <Body2 ml={4.5} mb={4} fontWeight={500} fontSize={13} sx={{
              color: '#808080'
            }}>
              Send campaign to customers that match specific filter criteria
            </Body2>
          </RadioGroup>
        </Grid>
        {
          sendTo === 'basefilter' ?
            <Grid ml={2} item mt={2}>
              <Body2 mb={2}>
                Filters:
              </Body2>
              <ClickText onClick={() => setShowFilter(!showFilter)} ClickIcon={<AddSquare />} text='Add filter' />
              <Box ref={boxRef} sx={{ width: '500px' }} mt={3}>
                {showFilter && <SelectFilterCampaign handleClose={() => setShowFilter(false)} value={filterValue} boxRef={boxRef} handleClick={(value) => setFilterValue(value)} />}
                {filterValue === 'With service' && <WithServiceSelect handleClose={() => setFilterValue('')} boxRef={boxRef} />}
              </Box>
            </Grid>
            : null
        }
      </Grid>
    </>
  )
} 
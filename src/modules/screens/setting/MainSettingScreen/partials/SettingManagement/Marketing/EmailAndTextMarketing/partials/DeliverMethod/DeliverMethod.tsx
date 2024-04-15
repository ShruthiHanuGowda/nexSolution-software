import React, { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import RadioGroup from '@mui/material/RadioGroup';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import {
  FormControlLabel,
} from '@flyksoft/design/components/importer';

export const DeliveryMethod = () => {
  const theme = useTheme();
  const [deliverMethod, setDeliverMethod] = useState('')
  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setDeliverMethod(event.target.value)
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
            Select Delivery Method
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={deliverMethod}
            onChange={handleIncDecRadioChange}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              '.MuiFormControlLabel-root': {
                marginRight: 1,
                marginLeft: 1,
              },
            }}
          >
            <FormControlLabel
              value={'email'}
              control={<Radio />}
              label='Email'
              onChange={handleIncDecRadioChange}
            />
            <FormControlLabel
              value={'text'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: 1,
                },
              }}
              label='Text'
              onChange={handleIncDecRadioChange}
            />
            <FormControlLabel
              value={'whatsapp'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: 1,
                },
              }}
              label='WhatsApp'
              onChange={handleIncDecRadioChange}
            />
          </RadioGroup>
        </Grid>
      </Grid>
    </>
  )
} 
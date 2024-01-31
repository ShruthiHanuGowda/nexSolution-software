import React, { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import RadioGroup from '@mui/material/RadioGroup';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const ServicePrice = (props: any) => {
  const { servicePrice } = props;
  const [incOrDecPrice, setIncOrDecPrice] = useState<string>('');

  function handleIncDecPriceRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setIncOrDecPrice((event.target as HTMLInputElement).value);
  }
  return (
    <>
      {servicePrice ? (
        <Grid container direction='column'>
          <Grid item lg={12} mt={2} ml={5}>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={incOrDecPrice}
              onChange={handleIncDecPriceRadioChange}
              sx={{
                display: 'flex',
                flexDirection: 'row',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 0,
                  marginLeft: 0,
                },
              }}
            >
              <FormControlLabel
                value={'increase'}
                control={<Radio />}
                label='increase price'
                onChange={handleIncDecPriceRadioChange}
              />
              <FormControlLabel
                value={'decrease'}
                control={<Radio />}
                label='decrease price'
                onChange={handleIncDecPriceRadioChange}
              />
            </RadioGroup>
          </Grid>
          <Grid item lg={12} ml={6.5} mt={4}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Increase Price by
            </Body2>
            <InputText size='small' placeholder='e.g. AED 10.00' />
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};

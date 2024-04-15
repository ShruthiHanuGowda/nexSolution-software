import React from 'react';
import RadioGroup from '@mui/material/RadioGroup';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';

import { optionServiceAtom } from '../../../..';

export const ServicePrice = (props: any) => {
  const { servicePrice } = props;
  const [newOption, setNewOption] = useAtom(optionServiceAtom);

  function handleIncDecPriceRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setNewOption((prevOption) => ({
      ...prevOption,
      options: prevOption.options.map((option, index) =>
        index === 0
          ? {
              ...option,
              changePrice: {
                ...option.changePrice,
                isActive: true,
                type:
                  event.target.value === 'increase' ? 'increase' : 'decrease',
              },
            }
          : option
      ),
    }));
  }
  console.log('newOption', newOption);
  return (
    <>
      {servicePrice ? (
        <Grid container direction='column'>
          <Grid item lg={12} mt={2} ml={5}>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={newOption?.options?.[0]?.changePrice?.type}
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
            <InputText
              size='small'
              placeholder='e.g. AED 10.00'
              value={newOption?.options?.[0]?.changePrice?.amount}
              onChange={(e) =>
                setNewOption({
                  ...newOption,
                  options: newOption.options.map((option, index) =>
                    index === 0
                      ? {
                          ...option,
                          changePrice: {
                            ...option.changePrice,
                            amount: e.target.value,
                          },
                        }
                      : option
                  ),
                })
              }
            />
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};

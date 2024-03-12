import React, { useState } from 'react';
import RadioGroup from '@mui/material/RadioGroup';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';

import { optionServiceAtom } from '../../../..';

export const ServiceDuration = (props: any) => {
  const { serviceDuration } = props;
  const [time, setTime] = useState<number>(0);
  const [newOption, setNewOption] = useAtom(optionServiceAtom);
  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setNewOption((prevOption) => ({
      ...prevOption,
      options: prevOption.options.map((option, index) =>
        index === 0
          ? {
              ...option,
              changeDuration: {
                ...option.changeDuration,
                isActive: true,
                type:
                  event.target.value === 'increase' ? 'increase' : 'decrease',
              },
            }
          : option
      ),
    }));
  }

  return (
    <>
      {serviceDuration ? (
        <Grid container direction='column'>
          <Grid item lg={12} mt={2} ml={5}>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={newOption?.options?.[0]?.changeDuration?.type}
              onChange={handleIncDecRadioChange}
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
                label='increase duration'
                onChange={handleIncDecRadioChange}
              />
              <FormControlLabel
                value={'decrease'}
                control={<Radio />}
                label='decrease duration'
                onChange={handleIncDecRadioChange}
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
              Decrease duration by
            </Body2>
            <Select
              onChange={(value) => {
                setTime(value);
              }}
              defaultValue='0 min'
              fullWidth
            >
              {[
                { value: 0, lable: '0 min' },
                { value: 5, lable: '5 min' },
                { value: 15, lable: '15 min' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};

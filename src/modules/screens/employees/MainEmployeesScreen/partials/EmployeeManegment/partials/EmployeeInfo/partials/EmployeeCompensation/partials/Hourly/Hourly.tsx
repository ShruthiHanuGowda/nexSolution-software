import { useState, useEffect } from 'react';
import { Body1, Body2, Box, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design';
export const Hourly = (props: any) => {
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const [hourlyVal, setHourlyVal] = useState('')
  useEffect(() => {
    if (dispatchCompleted) {
      props.submit();
    }
    return () => {
      setDispatchCompleted(false);
    };
  }, [dispatchCompleted]);
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        mb: 3,
        p: 2,
        pl: 4,
      }}
    >
      <FormControlLabel
        sx={{
          alignItems: 'start',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
        }}
        control={
          <Switch
            checked={props.hourly}
            onChange={() => {
              props.dispatch({
                type: 'UPDATE_ENABLE_HOURLY_COMMISSION',
                payload: !props.hourly,
              });
              setDispatchCompleted(true);
            }}
            sx={{ mr: 3 }}
            size='medium'
          />
        }
        label={
          <>
            <Body1 sx={{ mb: 1, fontWeight: 600 }}>Hourly</Body1>
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              Compensation is calculated using a flat rate per hour
            </Body2>
          </>
        }
      />
      {
        props.hourly && <Box ml={9} sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Body2 mt={2}>Amount per hour</Body2>
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'end' }}>
            <InputText type='number' sx={{
              ackgroundColor: '#F0F0F0',
              width: '160px',
              padding: '0',
              '& .MuiInputBase-root': { border: 'none', padding: '0rem' },
              '& .MuiInputBase-root:focus-within': { border: 'none' },
              '& .MuiInputBase-root:hover': { border: 'none' },
            }} placeholder='e.g. AED 10.00'
              value={hourlyVal}
              onChange={(e) => setHourlyVal(e.target.value)}
              size='0'
            />
            <Box mt={-2} sx={{ height: '1px', width: 150, backgroundColor: '#808080' }}>
            </Box>
          </Box>
        </Box>
      }
    </Box>
  );
};

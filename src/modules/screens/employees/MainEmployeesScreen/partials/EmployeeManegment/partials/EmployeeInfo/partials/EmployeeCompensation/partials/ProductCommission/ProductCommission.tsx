import { useState, useEffect } from 'react';
import { Body1, Body2, Box, FormControlLabel, InputText, Switch } from '@flyksoft/design';

export const ProductCommission = (props: any) => {
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const [commission, setCommission] = useState('')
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
            checked={props.product}
            onChange={() => {
              props.dispatch({
                type: 'UPDATE_ENABLE_PRODUCT_COMMISSION',
                payload: !props.product,
              });
              setDispatchCompleted(true);
            }}
            sx={{ mr: 3 }}
            size='medium'
          />
        }
        label={
          <>
            <Body1 sx={{ mb: 1, fontWeight: 600 }}>Product Commission</Body1>
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              Compensation is calculated as a percentage of product sales
            </Body2>
          </>
        }
      />
      {
        props.product && <Box ml={9} sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Body2 mt={2}>Default Percentage</Body2>
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'end' }}>
            <InputText sx={{
              ackgroundColor: '#F0F0F0',
              width: '100px',
              padding: '0',
              '& .MuiInputBase-root': { border: 'none', padding: '0rem' },
              '& .MuiInputBase-root:focus-within': { border: 'none' },
              '& .MuiInputBase-root:hover': { border: 'none' },
            }} placeholder='0%' value={commission} onChange={(e) => setCommission(e.target.value)} size='0' />
            <Box mt={-2} sx={{ height: '1px', width: 100, backgroundColor: '#808080' }}>
            </Box>
          </Box>
        </Box>
      }
    </Box>
  );
};

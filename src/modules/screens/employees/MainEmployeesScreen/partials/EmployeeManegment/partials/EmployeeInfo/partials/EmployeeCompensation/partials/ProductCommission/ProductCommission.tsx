import { useState, useEffect } from 'react';
import { Body1, Body2, Box, FormControlLabel, Switch } from '@flyksoft/design';

export const ProductCommission = (props: any) => {
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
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
    </Box>
  );
};

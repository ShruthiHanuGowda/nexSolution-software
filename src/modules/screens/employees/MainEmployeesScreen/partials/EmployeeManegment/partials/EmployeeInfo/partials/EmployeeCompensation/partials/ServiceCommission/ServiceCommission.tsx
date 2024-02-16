import { useState, useEffect } from 'react';
import {
  Body2,
  Box,
  FormControlLabel,
  Radio,
  Switch,
} from '@flyksoft/design/components';

export const ServiceCommission = (props: any) => {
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
        p: 4,
      }}
    >
      <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              checked={props.service}
              onChange={() => {
                props.dispatch({
                  type: 'UPDATE_ENABLE_SERVICE_COMMISSION',
                  payload: !props.service,
                });
                setDispatchCompleted(true);
              }}
              sx={{ mr: 1 }}
              size='medium'
            />
          }
          label='Service Commission'
        />
        <Body2 sx={{ color: (theme) => theme.palette.text.secondary, pl: 7 }}>
          Compensation is calculated as a percentage of service sales
        </Body2>

        <Box sx={{ pl: 7, pt: 2.5 }}>
          <FormControlLabel
            value='Basic service commission'
            control={<Radio />}
            label='Basic service commission'
          />
          <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
            A flat percentage of total sales
          </Body2>
        </Box>
        <Box sx={{ pl: 7, pt: 2.5 }}>
          <FormControlLabel
            value='Sliding scale service commission'
            control={<Radio />}
            label='Sliding scale service commission'
          />
          <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
            Percentage depends on amount sold
          </Body2>
        </Box>
      </Box>
    </Box>
  );
};

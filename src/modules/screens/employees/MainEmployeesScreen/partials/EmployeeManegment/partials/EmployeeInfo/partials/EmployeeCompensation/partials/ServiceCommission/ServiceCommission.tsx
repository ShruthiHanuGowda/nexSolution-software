import { useEffect, useState } from 'react';
import RadioGroup from '@mui/material/RadioGroup';

import {
  Body2,
  Box,
  FormControlLabel,
  InputText,
  Radio,
  Switch,
} from '@flyksoft/design/components';

import { CommissionTable } from './partials/CommissionTable/CommissionTable';

export const ServiceCommission = (props: any) => {
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const [commisionKind, setCommisionKind] = useState('');
  const [typeKind, setTypeKind] = useState('');
  const [basicServiceDefaultPercentage, setBasicServiceDefaultPercentage] =
    useState<number>(0);
  useEffect(() => {
    if (dispatchCompleted) {
      props.submit();
    }
    return () => {
      setDispatchCompleted(false);
    };
  }, [dispatchCompleted]);

  function handleCommisiontTypeChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setCommisionKind((event.target as HTMLInputElement).value);
  }

  function handleTypeKindChange(event: React.ChangeEvent<HTMLInputElement>) {
    setTypeKind((event.target as HTMLInputElement).value);
  }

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

        <RadioGroup
          aria-labelledby='demo-controlled-radio-buttons-group'
          name='controlled-radio-buttons-group'
          value={commisionKind}
          onChange={handleCommisiontTypeChange}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            '.MuiFormControlLabel-root': {
              marginRight: 1,
              marginLeft: -0.5,
            },
            marginTop: '2rem',
            paddingLeft: '3.5rem',
          }}
        >
          <FormControlLabel
            value='Basic'
            control={<Radio />}
            label='Basic service commission'
          />
          <Body2
            ml={5.5}
            mt={1}
            mb={4}
            sx={{ color: (theme) => theme.palette.text.secondary }}
          >
            A flat percentage of total sales
          </Body2>
          {commisionKind === "Basic" ? (
            <Box
              ml={5.5}
              mb={4}
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Body2>Default Percentage</Body2>
              <InputText
                sx={{
                  width: '100px',
                  borderBottom: '1px solid black',
                  ackgroundColor: '#F0F0F0',
                  '& input': {
                    padding: '0px !important',
                  },
                  padding: '0',
                  '& .MuiInputBase-root': {
                    border: 'none',
                    padding: '0',
                  },
                  '& .MuiInputBase-root:focus-within': { border: 'none' },
                  '& .MuiInputBase-root:hover': { border: 'none' },
                }}
                type='number'
                value={basicServiceDefaultPercentage}
                onChange={(e) =>
                  setBasicServiceDefaultPercentage(e.target.value)
                }
              />
            </Box>
          ) : null}
          <FormControlLabel
            value='Sliding'
            control={<Radio />}
            label='Sliding scale service commission'
          />
          <Body2
            ml={5.5}
            mt={1}
            mb={4}
            sx={{ color: (theme) => theme.palette.text.secondary }}
          >
            Percentage depends on amount sold
          </Body2>
        </RadioGroup>
        {commisionKind === 'Sliding' && (
          <Box sx={{ marginLeft: '4rem' }}>
            <CommissionTable />
          </Box>
        )}
        {commisionKind === 'Sliding' && (
          <Box ml={8} mt={4}>
            <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
              Type
            </Body2>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={typeKind}
              onChange={handleTypeKindChange}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: -0.5,
                },
                marginTop: '2rem',
              }}
            >
              <FormControlLabel
                value='Basic'
                control={<Radio />}
                label='Zero-based'
              />
              <Body2
                ml={5.5}
                mt={1}
                mb={4}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
                Rate of highest tier reached applies to total sales
              </Body2>

              <FormControlLabel
                value='Sliding'
                control={<Radio />}
                label='Progressive'
              />
              <Body2
                ml={5.5}
                mt={1}
                mb={4}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
                Percentages only apply to their respective tier
              </Body2>
            </RadioGroup>
          </Box>
        )}
      </Box>
    </Box>
  );
};

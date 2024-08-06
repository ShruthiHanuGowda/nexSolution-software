import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import RadioGroup from '@mui/material/RadioGroup';
import useMediaQuery from '@mui/material/useMediaQuery';

import {
  Body2,
  Box,
  FormControlLabel,
  InputText,
  Radio,
  Switch,
} from '@flyksoft/design/components';

import { CommissionTable } from './partials/CommissionTable/CommissionTable';
import { SetEmployeeServiceCommissionRequest, useHandleServiceCommission } from 'apis/Employee/EmployeeApis';
import { useDebounce } from 'react-use';
import { globalSuccessAtom } from 'store/jotai/globalAtom';
import { atom, useAtom, useSetAtom } from 'jotai';

export const employeeServiceComission = atom<SetEmployeeServiceCommissionRequest>({
  serviceCommissionType: 'basic',
  basic: {
    percent: 0
  },
  sliding: {
    tiers: [],
    type: 'zeroBased'
  }
});

export const ServiceCommission = (props: any) => {
  const matches = useMediaQuery('(max-width:450px)');
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const { t } = useTranslation();
  const updateEmployeeServiceCommissionMutation = useHandleServiceCommission();
  const [loading, setLoading] = useState<boolean>(false);
  const setSuccess = useSetAtom(globalSuccessAtom);
  const [update, setUpdate] = useState<boolean>(false);



  const [state, setState] = useAtom(employeeServiceComission);




  useDebounce(async () => {
    if (!update) {
      return;
    }
    try {
      setLoading(true);
      

      await updateEmployeeServiceCommissionMutation.mutateAsync({
        id: props.id,
        body: state
      });


      setTimeout(() => {
        setLoading(false);
      }, 500)

      setSuccess("Successfully updated");
      setUpdate(false);
    } catch (error) {
      setTimeout(() => {
        setLoading(false);
      }, 500)
    }


  }, 1000, [state]);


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
        mb: { lg: 3, xs: 1 },
        p: { lg: 4, xs: 1 },
        mx: { lg: 0, xs: 2 },
        mt: { lg: 0, xs: 2 },
      }}
    >
      <Box
        sx={{
          pt: { lg: 3, xs: 1 },
          display: 'grid',
          gap: 1,
          mb: { lg: 5, xs: 2 },
        }}
      >
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: matches ? '12px' : '16px',
              fontWeight: 600,
            },
          }}
          control={
            <Switch
              disabled={loading}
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
          label={t('Service Commission')}
        />
        <Body2
          sx={{
            color: (theme) => theme.palette.text.secondary,
            pl: 7,
          }}
          fontSize={matches ? '10px' : '16px'}
        >
          {t('Compensation is calculated as a percentage of service sales')}
        </Body2>

        <RadioGroup

          aria-labelledby='demo-controlled-radio-buttons-group'
          name='controlled-radio-buttons-group'
          value={state.serviceCommissionType}
          onChange={(e) => {
            setState({
              ...state,
              serviceCommissionType: (e.target.value as 'basic' | 'slidingScale' | undefined) ?? 'basic'
            });
            setUpdate(true);
          }}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            '.MuiFormControlLabel-root': {
              marginRight: 1,
              marginLeft: -0.5,
            },
            marginTop: matches ? '1rem' : '2rem',
            paddingLeft: '3.5rem',
          }}
        >
          <FormControlLabel
            disabled={loading}
            value='basic'
            control={<Radio />}
            label={t('Basic service commission')}
            sx={{
              '& .MuiTypography-root': {
                fontSize: matches ? '13px' : '16px',
              },
            }}
          />
          <Body2
            ml={5.5}
            mt={1}
            mb={{ lg: 4, xs: 2 }}
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontSize: matches ? '12px' : '14px',
            }}
          >
            {t('A flat percentage of total sales')}
          </Body2>
          {state.serviceCommissionType === 'basic' ? (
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
              <Body2 fontSize={{ lg: '15px', xs: '10px' }}>
                {t('Default Percentage')}
              </Body2>
              <InputText
                disabled={loading}
                sx={{
                  width: matches ? '40px' : '100px',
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
                value={state.basic?.percent ?? 0}
                onChange={(e) => {
                  setState({
                    ...state,
                    basic: {
                      percent: Number(e.target.value) ?? 0
                    }
                  });
                  setUpdate(true);
                }}
              />
            </Box>
          ) : null}
          <FormControlLabel
            disabled={loading}
            value='slidingScale'
            control={<Radio />}
            label={t('Sliding scale service commission')}
            sx={{
              '& .MuiTypography-root': {
                fontSize: matches ? '13px' : '16px',
              },
            }}
          />
          <Body2
            ml={5.5}
            mt={1}
            mb={{ lg: 4, xs: 2 }}
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontSize: matches ? '12px' : '14px',
            }}
          >
            {t('Percentage depends on amount sold')}
          </Body2>
        </RadioGroup>
        {state.serviceCommissionType === 'slidingScale' && (
          <Box sx={{ marginLeft: !matches ? '4rem' : '0' }}>
            <CommissionTable
              tiers={state.sliding?.tiers ?? []}
              currencyType={props.currencyType ?? 'AED'}
              setUpdate={setUpdate}
            />
          </Box>
        )}
        {state.serviceCommissionType === 'slidingScale' && (
          <Box ml={{ lg: 8, xs: 0 }} mt={{ lg: 4, xs: 2 }}>
            <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
              {t('Type')}
            </Body2>
            <RadioGroup

              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={state.sliding?.type}
              onChange={(e) => {
                setState({
                  ...state,
                  sliding: {
                    tiers: state.sliding?.tiers ?? [],
                    type: (e.target.value as "progressive" | "zeroBased") ?? "progressive"
                  }
                });
                setUpdate(true);
              }}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: -0.5,
                },
                marginTop: !matches ? '2rem' : '1rem',
              }}
            >
              <FormControlLabel
                disabled={loading}
                value='zeroBased'
                control={<Radio />}
                label='Zero-based'
                sx={{
                  fontSize: matches ? '12px' : '16px',
                  '& .MuiTypography-root': {
                    fontSize: matches ? '12px' : '16px',
                  },
                }}
              />
              <Body2
                ml={5.5}
                mt={{ lg: 1, xs: 0 }}
                mb={{ lg: 4, xs: 2 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
                fontSize={{ lg: 14, xs: 10 }}
              >
                {t('Rate of highest tier reached applies to total sales')}
              </Body2>

              <FormControlLabel
                disabled={loading}
                value='progressive'
                control={<Radio />}
                label='Progressive'
                sx={{
                  fontSize: matches ? '12px' : '16px',
                  '& .MuiTypography-root': {
                    fontSize: matches ? '12px' : '16px',
                  },
                }}
              />
              <Body2
                ml={5.5}
                mt={{ lg: 1, xs: 0 }}
                mb={{ lg: 4, xs: 2 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
                fontSize={{ lg: 14, xs: 10 }}
              >
                {t('Percentages only apply to their respective tier')}
              </Body2>
            </RadioGroup>
          </Box>
        )}
      </Box>
    </Box>
  );
};

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';

import {
  Body1,
  Body2,
  Box,
  FormControlLabel,
  InputText,
  Switch,
} from '@flyksoft/design';
import { SetEmployeeSalaryCommissionRequest, useHandleSalaryCommission } from 'apis/Employee/EmployeeApis';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useDebounce } from 'react-use';
import { globalSuccessAtom } from 'store/jotai/globalAtom';

export const employeeSalaryComission = atom<SetEmployeeSalaryCommissionRequest>({
  amount: 0

});

export const Salary = (props: any) => {
  const matches = useMediaQuery('(max-width:450px)');
  const [dispatchCompleted, setDispatchCompleted] = useState(false);
  const { t } = useTranslation();

  const [loading, setLoading] = useState<boolean>(false);
  const setSuccess = useSetAtom(globalSuccessAtom);
  const updateEmployeeSalaryCommissionMutation = useHandleSalaryCommission();
  const [state, setState] = useAtom(employeeSalaryComission);
  const [update, setUpdate] = useState<boolean>(false);

  useDebounce(async () => {
    if (!update) {
      return;
    }
    try {
      setLoading(true);


      await updateEmployeeSalaryCommissionMutation.mutateAsync({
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
        p: 2,
        pl: { lg: 4, xs: 2 },
        mx: { lg: 0, xs: 2 },
      }}
    >
      <FormControlLabel
        sx={{
          alignItems: 'start',
          '& .MuiTypography-root': {
            fontSize: !matches ? '16px' : '12px',
            fontWeight: 500,
          },
        }}
        control={
          <Switch
            disabled={loading}
            checked={props.salaryState}
            onChange={() => {
              props.dispatch({
                type: 'UPDATE_ENABLE_SALARY',
                payload: !props.salaryState,
              });
              setDispatchCompleted(true);
            }}
            sx={{ mr: 3 }}
            size='medium'
          />
        }
        label={
          <>
            <Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Salary')}</Body1>
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              {t('Compensation is calculated using time intervals')}
            </Body2>
          </>
        }
      />
      {props.salaryState && (
        <Box
          ml={9}
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Body2 mt={2} fontSize={{ lg: 16, xs: 10 }}>
            {t('Amount per month')}
          </Body2>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'end',
            }}
          >
            <InputText
             disabled={loading}
              type='number'
              sx={{
                ackgroundColor: '#F0F0F0',
                width: matches ? '100px' : '160px',
                padding: '0',
                '& .MuiInputBase-root': { border: 'none', padding: '0rem' },
                '& .MuiInputBase-root:focus-within': { border: 'none' },
                '& .MuiInputBase-root:hover': { border: 'none' },
              }}
              placeholder='e.g. AED 10.00'
              value={state.amount ?? 0}
              onChange={(e) => {
                setState({
                  amount: Number(e.target.value) ?? 0

                });
                setUpdate(true);
              }}
            />
            <Box
              mt={-2}
              sx={{
                height: '1px',
                width: matches ? 100 : 150,
                backgroundColor: '#808080',
              }}
            ></Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

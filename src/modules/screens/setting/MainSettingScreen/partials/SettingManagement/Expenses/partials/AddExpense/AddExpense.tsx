import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import {
  useAddExpense,
  useEditExpense,
  useGetExpenseItem,
  useGetExpensesPaymentMethods,
} from 'apis/settings/expenseApis';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { Formik } from 'formik';
import { expenseSchema } from 'schemas';
import { DEFAULT_EXPENSE_UPLOAD, TExpenseUpload } from 'types/expens';
import { MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import FormikSelect from '@flyksoft/design/components/formik/FormikSelect';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ROUTES } from '@flyksoft/routes/router';

import { BusinessSetupSideBar } from '../../../BusinessSetupSideBar/BusinessSetupSideBar';

const AddExpense = () => {
  const { t } = useTranslation();
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();

  const [searchParams] = useSearchParams();
  const id = useMemo(() => searchParams.get('id') || undefined, [searchParams]);
  const isEditMode = useMemo(() => !!searchParams.get('id'), [searchParams]);

  const { data: vatTypes } = useGetVatsQuery();
  const { expensesPaymentMethods } = useGetExpensesPaymentMethods();
  const { data: employees } = useGetEmployees('', false);

  const { editExpense } = useEditExpense();
  const { addExpense } = useAddExpense();

  const { expense: expenseToEdit } = useGetExpenseItem(id);
  const expenseUploadToEdit = useMemo<TExpenseUpload | undefined>(() => {
    if (!expenseToEdit) {
      return;
    }
    const { vat, employee, ...expense } = expenseToEdit;

    return {
      ...expense,
      vat: vat.id,
      employee: employee.id,
    };
  }, [expenseToEdit]);

  const navigate = useNavigate();

  return (
    <Formik<TExpenseUpload>
      initialValues={expenseUploadToEdit || DEFAULT_EXPENSE_UPLOAD}
      enableReinitialize
      validationSchema={expenseSchema}
      onSubmit={async (values, actions) => {
        if (isEditMode) {
          await editExpense(values);
        } else {
          await addExpense(values);
        }

        actions.resetForm();
        navigate(ROUTES.SETTING_EXPENSES.main.href);
      }}
    >
      {(props) => {
        return (
          <Grid
            onSubmit={props.handleSubmit}
            component='form'
            container
            sx={{
              border: (theme) => `2px solid ${theme.palette.grey[300]}`,
              borderRadius: (theme) => theme.spacing(4.5),
              boxShadow: (theme) => theme.shadows[11],
              backgroundColor: (theme) => theme.palette.grey[100],
              overflow: 'hidden',
              mr: { lg: 3, xs: 2 },
              ml: { lg: 3, xs: 2 },
              width: 'auto',
              justifyContent: {
                xs: 'center',
                lg: 'start',
              },
            }}
          >
            {matches && (
              <Grid item xl={2.5} lg={3} md={3}>
                <BusinessSetupSideBar />
              </Grid>
            )}
            <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{overflow: 'scroll', height: 'calc(100vh - 135px)' }}>
              <Grid
                container
                p={2}

                mt={4}
                sx={{
                  borderRadius: (theme) => theme.spacing(2.5),
                  border: (theme) => `2px solid ${theme.palette.grey[200]}`,
                  backgroundColor: (theme) => theme.palette.background.paper,
                  width: '550px',
                  [theme.breakpoints.down('sm')]: {
                    width: 'auto',
                  },
                }}
                direction='column'
              >
                <Grid item lg={8}>
                  <Grid item>
                    <Body2 fontSize={20} fontWeight={500}>
                      {t('New Expenses')}
                    </Body2>
                  </Grid>
                  <Grid item mt={4}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Date')}
                    </Body2>
                    <FormikInputText
                      name='date'
                      placeholder={t('Select the date')}
                      type='date'
                    />
                  </Grid>
                  <Grid item mt={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Name')}
                    </Body2>
                    <FormikInputText
                      name='name'
                      placeholder={t('Enter the name')}
                    />
                  </Grid>
                  <Grid item mt={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Expenses type')}
                    </Body2>
                    <FormikInputText
                      name='type'
                      size='small'
                      placeholder='e.g. Stationary expenses'
                    />
                  </Grid>
                  <Grid item mt={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Employee')}
                    </Body2>
                    <FormikSelect name='employee' fullWidth>
                      {employees?.results?.map((i) => (
                        <MenuItem key={i.id} value={i.id}>
                          {i.name}
                        </MenuItem>
                      ))}
                    </FormikSelect>
                  </Grid>
                  <Grid item mt={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Payment method')}
                    </Body2>
                    <FormikSelect name='paymentMethod' fullWidth>
                      {expensesPaymentMethods?.results?.map((i) => (
                        <MenuItem key={i} value={i}>
                          {i}
                        </MenuItem>
                      ))}
                    </FormikSelect>
                  </Grid>
                  <Grid item mt={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Vat')}
                    </Body2>
                    <FormikSelect name='vat' fullWidth>
                      {vatTypes?.results?.map((i) => (
                        <MenuItem key={i.id} value={i.id}>{i.amount}%</MenuItem>
                      ))}
                    </FormikSelect>
                  </Grid>
                  <Grid item>
                    <Body2
                      sx={{
                        fontWeight: 500,
                      }}
                      mt={2}
                    >
                      {t('Amount')}
                    </Body2>
                    <FormikInputText
                      name='amount'
                      type='number'
                      placeholder={t('Cash payment out of the cash drawer.')}
                    />
                  </Grid>
                  <Box
                    sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
                  >
                    <Button
                      variant='outlined'
                      onClick={() => navigate(ROUTES.SETTING_EXPENSES.main.href)}
                    >
                      {t('Cancel')}
                    </Button>
                    <Button
                      type='submit'
                      disabled={props.isSubmitting}
                      sx={{ px: 4 }}
                      variant='contained'
                    >
                      {t('Save')}
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        );
      }}
    </Formik>
  );
};

export default AddExpense;

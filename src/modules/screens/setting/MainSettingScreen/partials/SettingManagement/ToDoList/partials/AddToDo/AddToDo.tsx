import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useAddToDO, useEditToDO, useGetToDo } from 'apis/settings/todoApis';
import { Formik } from 'formik';
import { todoSchema } from 'schemas';
import { DEFAULT_TODO, TTodo } from 'types/todo';

import { MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import FormikSelect from '@flyksoft/design/components/formik/FormikSelect';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ROUTES } from '@flyksoft/routes/router';

import { BusinessSetupSideBar } from '../../../BusinessSetupSideBar/BusinessSetupSideBar';

const AddToDo = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const isEditMode = useMemo(() => !!id, [searchParams]);
  const theme = useTheme();
  const navigate = useNavigate();
  const { todo } = useGetToDo(id!);
  const { editToDo } = useEditToDO();
  const { addToDo } = useAddToDO();
  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();
  return (
    <Formik<TTodo>
      initialValues={todo || DEFAULT_TODO}
      enableReinitialize
      validationSchema={todoSchema}
      onSubmit={async (values, actions) => {
        if (isEditMode) {
          await editToDo(values);
        } else {
          await addToDo(values);
        }
        navigate(ROUTES.SETTING_TODO_LIST.main.href);
        actions.resetForm();
      }}
    >
      {(props) => (
        <Grid
          component='form'
          onSubmit={props.handleSubmit}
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
          <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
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
                    {t('New List')}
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
                    {t('List Name')}
                  </Body2>
                  <FormikInputText
                    name='name'
                    size='small'
                    placeholder={t('Cleaning the massage room')}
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
                    {t('Date')}
                  </Body2>
                  <FormikInputText
                    type='date'
                    name='date'
                    size='small'
                    placeholder='2/16/2024'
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
                    {t('Status')}
                  </Body2>
                  <FormikSelect name='status' defaultValue='Done' fullWidth>
                    {[
                      { value: 'upcoming', lable: t('Upcoming') },
                      { value: 'tomorrow', lable: t('Tomorrow') },
                      { value: 'done', lable: t('Done') },
                    ].map((i) => (
                      <MenuItem key={i.value} value={i.value}>{i.lable}</MenuItem>
                    ))}
                  </FormikSelect>
                </Grid>
                <Grid item>
                  <Body2
                    sx={{
                      fontWeight: 500,
                    }}
                    my={2}
                  >
                    {t('Description')}
                  </Body2>
                  <FormikInputText
                    placeholder={t('Enter your description')}
                    multiline
                    rows={3}
                    name='description'
                  />
                </Grid>
                <Box
                  sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
                >
                  <Link to={ROUTES.SETTING_TODO_LIST.main.href}>
                    <Button variant='outlined'>{t('Cancel')}</Button>
                  </Link>
                  <Button
                    type='submit'
                    loading={props.isSubmitting}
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
      )}
    </Formik>
  );
};

export default AddToDo;
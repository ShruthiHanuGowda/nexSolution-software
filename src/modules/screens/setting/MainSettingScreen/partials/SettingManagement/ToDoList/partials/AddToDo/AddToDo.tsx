import { useMemo } from 'react';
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

export const AddToDo = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const isEditMode = useMemo(() => !!id, [searchParams]);
  const theme = useTheme();
  const navigate = useNavigate();
  const { todo } = useGetToDo(id!);
  const { editToDo } = useEditToDO();
  const { addToDo } = useAddToDO();
  const matches = useMediaQuery('(min-width:900px)');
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
              lg={8}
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
              <Grid item>
                <Body2 fontSize={20} fontWeight={500}>
                  New List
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
                  List Name
                </Body2>
                <FormikInputText
                  name='name'
                  size='small'
                  placeholder='Cleaning the massage room'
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
                  Date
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
                  Status
                </Body2>
                <FormikSelect name='status' defaultValue='Done' fullWidth>
                  {[
                    { value: 'upcoming', lable: 'Upcoming' },
                    { value: 'tomorrow', lable: 'Tomorrow' },
                    { value: 'done', lable: 'Done' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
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
                  Description
                </Body2>
                <FormikInputText
                  placeholder='Enter your description.'
                  multiline
                  rows={3}
                  name='description'
                />
              </Grid>
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Link to={ROUTES.SETTING_TODO_LIST.main.href}>
                  <Button variant='outlined'>Cancel</Button>
                </Link>
                <Button
                  type='submit'
                  disabled={props.isSubmitting}
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      )}
    </Formik>
  );
};

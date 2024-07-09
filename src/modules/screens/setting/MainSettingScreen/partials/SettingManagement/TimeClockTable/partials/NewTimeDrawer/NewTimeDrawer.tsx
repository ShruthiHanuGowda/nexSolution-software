import { FunctionComponent, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { TextField, Typography } from '@mui/material';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import {
  useAddTimeClock,
  useEditTimeClock,
  useGetTimeClock,
} from 'apis/settings/timeClockApis';
import { ErrorMessage, Formik } from 'formik';
import { useAtomValue } from 'jotai';
import moment from 'moment';
import { timeClockSchema } from 'schemas';
import { selectedBranchAtom } from 'store/jotai/branch';
import { TTimeClock } from 'types/TTimeClock';

import {
  Autocomplete,
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import { CloseSvg } from '@flyksoft/icons/svg';

import './NewTimeDrawer.css';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const NewTimeDrawer: FunctionComponent<Props> = (props) => {
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const { editTimeClock, editTimeClockLoading } = useEditTimeClock();
  const id = searchParams.get('id');
  const isEditMode = useMemo(() => !!id, [searchParams]);

  const { timeClock } = useGetTimeClock(id);

  const { addTimeClock, addTimeClockLoading } = useAddTimeClock();
  const selectedBranch = useAtomValue(selectedBranchAtom);
  const { data: employees, isLoading: employeesLoading } = useGetEmployees(
    '',
    false
  );
  const { t } = useTranslation();
  const handleClose = () => {
    searchParams.delete('id');
    setSearchParams(searchParams);
    props.onClose();
  };
  const list = () => (
    <Formik<Partial<TTimeClock>>
      initialValues={
        {
          ...timeClock,
          clockIn: moment(timeClock?.clockIn).format('hh:mm'),
          clockOut: moment(timeClock?.clockOut).format('hh:mm'),
        } || {
          branch: selectedBranch!,
          clockIn: moment().format('hh:mm'),
          clockOut: moment().format('hh:mm'),
          date: moment().format('YYYY-MM-DD'),
          note: '',
        }
      }
      enableReinitialize
      onSubmit={async (values, actions) => {
        const clockIn = values.clockIn!.split(':');
        const clockOut = values.clockOut!.split(':');
        const data = {
          date: values.date!,
          employee: values.employee!.id,
          clockIn: moment(values.date)
            .set({
              hour: +clockIn![0]!,
              minute: +clockIn![1]!,
            })
            .toISOString(),
          clockOut: moment(values.date)
            .set({
              hour: +clockOut![0]!,
              minute: +clockOut![1]!,
            })
            .toISOString(),
          note: values.note,
        };
        if (isEditMode) {
          await editTimeClock({ ...data, id: values.id! });
        } else {
          await addTimeClock(data);
        }
        actions.resetForm();
        handleClose();
      }}
      validationSchema={timeClockSchema}
    >
      {(formik) => (
        <Box
          component='form'
          onSubmit={formik.handleSubmit}
          sx={{
            pl: { lg: 3, xs: 2 },
            pt: { lg: 5, xs: 2 },
            pr: { lg: 3, xs: 2 },
          }}
          role='presentation'
        >
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              pb: { lg: 5, xs: 4 },
            }}
          >
            <ButtonBase onClick={handleClose}>
              <CloseSvg />
            </ButtonBase>
            <Subtitle2>{t('New Time Card')}</Subtitle2>
          </Box>
          <Box sx={{ display: 'grid', gap: 4 }}>
            <Box>
              <Body2
                sx={{
                  color: '#808080',
                  mb: 1,
                }}
                fontSize={14}
                fontWeight={600}
              >
                {t('Employee')}
              </Body2>
              <Autocomplete
                disablePortal
                id='combo-box-demo'
                loading={employeesLoading}
                options={
                  employees?.results?.map((x) => ({
                    id: x.id,
                    label: x.name,
                  })) ?? []
                }
                getOptionLabel={(option) => option.label || employeeQuery}
                onChange={(event, newValue) => {
                  formik.setFieldValue(
                    'employee',
                    newValue
                      ? { id: newValue.id!, name: newValue.label! }
                      : undefined
                  );
                }}
                value={{
                  id: formik.values.employee?.id,
                  label: formik.values.employee?.name,
                }}
                sx={{
                  mt: -2,
                  mb: 2,
                }}
                inputValue={employeeQuery}
                onInputChange={(e, value) => setEmployeeQuery(value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder='Search service...'
                    label='employee'
                  />
                )}
              />
              <Typography
                sx={(theme) => ({
                  color: theme.palette.error.main,
                  fontSize: '14px',
                })}
              >
                <ErrorMessage name='employee' />
              </Typography>
            </Box>
            <Box>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 500,
                  fontSize: 13,
                }}
              >
                {t('Date')}
              </Body2>
              <FormikInputText name='date' type='date' />
            </Box>

            <Box>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 500,
                  fontSize: 13,
                }}
              >
                {t('Clock-In')}
              </Body2>
              <FormikInputText name='clockIn' type='time' />

              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 500,
                  fontSize: 13,
                }}
                mt={2}
              >
                {t('Clock-Out')}
              </Body2>
              <FormikInputText name='clockOut' type='time' />
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                {t('Note')}
              </Body2>
              <FormikInputText name='note' />
            </Box>

            <Box
              sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
            >
              <Button variant='outlined' onClick={handleClose}>
                {t('Cancel')}
              </Button>
              <Button
                disabled={addTimeClockLoading || editTimeClockLoading}
                sx={{ px: 4 }}
                variant='contained'
                type='submit'
              >
                {isEditMode ? t('Save') : t('Add')}
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Formik>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={props.open}
          onClose={handleClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};

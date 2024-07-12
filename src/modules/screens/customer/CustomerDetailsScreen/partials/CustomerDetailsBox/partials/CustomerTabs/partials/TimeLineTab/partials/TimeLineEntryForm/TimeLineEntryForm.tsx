/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import {
  Autocomplete,
  styled,
  TextField,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import RadioGroup from '@mui/material/RadioGroup';
import { DatePicker } from '@mui/x-date-pickers';
import { useAddTimeLine } from 'apis/Customer/customerApi';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { atom, useSetAtom } from 'jotai';
import { timeLineSchema } from 'schemas';

import {
  Body2,
  Box,
  Button,
  Grid,
  InputText,
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { AddSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import {
  initialTimeLine,
  TimeLine,
} from '@flyksoft/modules/screens/customer/types';

export const timelineAtom = atom();
export const TimeLineEntryForm = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [timeLine, setTimeLine] = useState<TimeLine>(initialTimeLine);
  const [employeeQuery, setEmployeeQuery] = useState('');
  const { data: searchEmployee } = useGetEmployeesSearch(employeeQuery);
  const { id } = useParams();
  const addTimeLine = useAddTimeLine(id);
  const setAlert = useSetAtom(alertAtom);
  const { t } = useTranslation();
  const handleAdd = () => {
    addTimeLine(timeLine);
  };

  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    // setType((event.target as HTMLInputElement).value);
    setTimeLine({
      ...timeLine,
      category: (event.target as HTMLInputElement).value,
    });
    setFieldValue('category', (event.target as HTMLInputElement).value);
  }
  const onSubmit = async (values, actions) => {
    addTimeLine.mutate(values, {
      onSuccess: () => {
        actions.resetForm();
        setAlert({
          open: true,
          message: 'Timeline successfully added',
          severity: 'success',
        });
      },
    });
  };
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      note: '',
      employee: '',
      date: '',
      category: 'general',
    },
    validationSchema: timeLineSchema,
    onSubmit,
  });

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Box
        sx={{
          mt: { lg: 5, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 2, xs: 0.5 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Body2 fontSize={16} fontWeight={600}>
          {t('Note')}
        </Body2>
        <Grid container>
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Date')}
            </Body2>
            <StyledDatePicker
              // value={timeLine?.date}
              // onChange={(date) => {
              //   setTimeLine({
              //     ...timeLine,
              //     date: dayjs(date).format('YYYY-MM-DD'),
              //   });
              // }}
              value={dayjs(values.date)}
              id='date'
              onChange={(date) => {
                if (date && dayjs(date).isValid()) {
                  setFieldValue('date', dayjs(date).format('YYYY-MM-DD'));
                }
              }}
              renderInput={(params) => <TextField {...params} />}
            />
            {errors.date && touched.date && (
              <ErrorTitle>{errors.date}</ErrorTitle>
            )}
          </Grid>
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Note by')}
            </Body2>
            <Autocomplete
              disablePortal
              // value={employeeQuery}
              id='employee'
              value={
                employeesList.find(
                  (employee) => employee.id === values?.employee
                )?.label
              }
              id='combo-box-demo'
              options={employeesList}
              sx={{
                pl: { lg: 5, xs: 4 },
                alignContent: 'center',
                '&.MuiAutocomplete-root': {
                  paddingLeft: 0,
                },
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  // Set the id of the selected employee to hadAppointmentWith state
                  setFieldValue('employee', newValue.id);
                  setTimeLine({
                    ...timeLine,
                    employee: newValue.id,
                  });
                }
              }}
              renderInput={(params) => (
                <InputText
                  {...params}
                  value={employeeQuery}
                  onChange={(e) => {
                    setEmployeeQuery(e.target.value);
                    // setHadAppointmentWith(e.target.value);
                  }}
                  placeholder={t('Search employee')}
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
            {errors.employee && touched.employee && (
              <ErrorTitle>{errors.employee}</ErrorTitle>
            )}
          </Grid>
        </Grid>

        <Grid container>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={timeLine?.category}
            onChange={handleAddressChange}
            id='category'
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: 2,
              width: '100%',
              '.MuiFormControlLabel-root': {
                m: 0,
              },
              '.MuiButtonBase-root': {
                p: 1,
              },
            }}
          >
            <FormControlLabel
              sx={{ mr: 0 }}
              value={'allergy'}
              control={<Radio />}
              label={t('Allergy')}
              onChange={handleAddressChange}
            />

            <FormControlLabel
              value={'formula'}
              control={<Radio />}
              label={t('Formula')}
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'general'}
              control={<Radio />}
              label={t('General')}
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'popup'}
              control={<Radio />}
              label={t('Pop-Up Notes')}
              onChange={handleAddressChange}
            />
          </RadioGroup>
          {errors.category && touched.category && (
            <ErrorTitle>{errors.category}</ErrorTitle>
          )}
        </Grid>
        <InputText
          placeholder={t('Write on entry')}
          multiline
          rows={!isMatch ? 4 : 2}
          id='note'
          value={values?.note}
          onChange={(e) => {
            setTimeLine({
              ...timeLine,
              note: e.target.value,
            });
            setFieldValue('note', e.target.value);
          }}
        />
        {errors.note && touched.note && <ErrorTitle>{errors.note}</ErrorTitle>}
        <div>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginTop: 2,
            }}
          >
            {/* {thumbs} */}
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              alignItems: 'start',
            }}
          >
            <Button
              variant='contained'
              startIcon={<AddSvg />}
              type='submit'
              // onClick={handleAdd}
            >
              {t('Add')}
            </Button>
          </Box>
        </div>
      </Box>
    </form>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});

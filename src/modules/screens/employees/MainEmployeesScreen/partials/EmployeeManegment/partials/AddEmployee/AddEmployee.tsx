import { Select, styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import {
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from 'apis/Category/categoryApi';
import { useAddEmployee, useEditEmployee } from 'apis/Employee/EmployeeApis';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { useAtom, useAtomValue } from 'jotai';
import { MuiTelInput } from 'mui-tel-input';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { employeeSchema } from 'schemas';

import {
  Body1,
  Body2,
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  Grid,
  InputText,
  MenuItem,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import {
  addCategoryModalAtom,
  deleteCategoryModalAtom,
  editCategoryModalAtom,
  manageCategoryModalAtom,
} from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct';
import AddCategoryModal from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/AddCategoryModal';
import EditCatModal from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/EditCatModal';
import ManageCategoryModal, {
  selectedCategoryAtom,
} from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/ManageCategoryModal';
import { ROUTES } from '@flyksoft/routes/router';
import { AppContext } from '@flyksoft/app/App';
interface IAddEmployeeProps {
  employeeDetails: any;
  edit: boolean;
}

export const AddEmployee = (props) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const {setAddEmployeeList }: any = useContext(AppContext);
  const { editEmployee } = useEditEmployee();
  const [loading, setLoading] = useState<boolean>(false);
  const [manageCategoryModal, setManageCategoryModal] = useAtom(
    manageCategoryModalAtom
  );
  const [addCategoryModal, setAddCategoryModal] = useAtom(addCategoryModalAtom);
  const [editCategoryModal, setEditCategoryModal] = useAtom(
    editCategoryModalAtom
  );
  const [deleteCategoryModal, setDeleteCategoryModal] = useAtom(
    deleteCategoryModalAtom
  );
  const deleteCategoryMutation = useDeleteCategoryMutation();
  const selectedCat = useAtomValue(selectedCategoryAtom);
  const handleDeleteCat = () => {
    deleteCategoryMutation.mutate(selectedCat?.id!);

    setDeleteCategoryModal(false);
  };
  const { t } = useTranslation();
  const { data: categories } = useFetchCategoriesQuery('employee');
  const { addEmployee, isSuccess, data } = useAddEmployee();
  console.log("dataaa", data)
  const onSubmit = async (valuestemp, actions) => {
    setLoading(true)
    const values = {
      ...valuestemp,
      birthday: valuestemp.birthday === '' ? null : valuestemp.birthday,
      timeClockPin:
        valuestemp.timeClockPin === '' ? null : valuestemp.timeClockPin,
    };
    if (props.edit) {
      await editEmployee({
        ...values,
        userType: values.userType.toLowerCase(),
      });
      setLoading(false);
    } else {
      const responseData = await addEmployee({
        ...values,
        userType: values.userType.toLowerCase(),
      });
      console.log("responseDataresponseData", responseData)
      setAddEmployeeList(responseData)
      setLoading(false);
      props.onCancel();
    }
    props.onCancel();
  };
  useEffect(() => {
    if (isSuccess) {
      resetForm();
    }
  }, [isSuccess]);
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
    resetForm,
  } = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      displayName: '',
      email: '',
      phone: {
        prefix: '',
        number: '',
      },
      userType: 'normal',
      timeClockPin: null,
      isServiceProvider: false,
      enableOnlineBooking: false,
      requireCreditCard: false,
      gender: 'male',
      birthday: null,
      category: '',
    },
    validationSchema: employeeSchema,
    onSubmit,
  });
  useEffect(() => {
    if (props.employeeDetails) {
      // const phone = props.employeeDetails.phone;
      // const phonePrefix = phone.prefix + ' ' + phone.number;
      setValues({
        ...props.employeeDetails,
        // prefixnumber: phonePrefix,
        category: props?.employeeDetails?.category?.id,
      });
    }
  }, [props?.employeeDetails]);

  const handleClick = () => {
    navigate(ROUTES.EMPLOYEES.main.href)
  }

  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.default,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          width: 'auto',
          mx: { lg: props?.edit ? 1 : 10, xs: 2 },
          my: { lg: props?.edit ? 1 : 4.5, xs: 2 },
          py: { lg: 4, xs: 2 },
          px: { lg: 7, xs: 3 },
        }}
      >
        <Subtitle2>{props.edit ? t('Details') : t('New Employee')}</Subtitle2>
        <Box
          sx={{
            pt: 3,
            display: 'grid',
            gap: 3,
          }}
        >
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('First name')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter first name')}
              value={values.firstName ?? ''}
              id='firstName'
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {errors.firstName && touched.firstName && (
              <ErrorTitle>{errors.firstName}</ErrorTitle>
            )}
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Last name')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter last name')}
              value={values.lastName ?? ''}
              id='lastName'
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {errors.lastName && touched.lastName && (
              <ErrorTitle>{errors.lastName}</ErrorTitle>
            )}
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Display name')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter display name')}
              value={values.displayName ?? ''}
              id='displayName'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.displayName && touched.displayName && (
              <ErrorTitle>{errors.displayName}</ErrorTitle>
            )}
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Birthday')}
            </Body2>
            <StyledDatePicker
              value={dayjs(values.birthday) ?? ''}
              onChange={(date: any) => {
                if (date && dayjs(date).isValid()) {
                  setFieldValue('birthday', dayjs(date).format('YYYY-MM-DD'));
                }
              }}
            // onBlur={handleBlur}
            />
            {errors.birthday && touched.birthday && (
              <ErrorTitle>{errors.birthday}</ErrorTitle>
            )}
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Email')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('me@example.com')}
              value={values.email ?? ''}
              id='email'
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {errors.email && touched.email && (
              <ErrorTitle>{errors.email}</ErrorTitle>
            )}
          </Grid>

          <MuiTelInput
            defaultCountry='AE'
            sx={{
              '& .MuiButtonBase-root': {
                border: 'none',
                backgroundColor: 'inherit',
                borderRadius: 0,
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              },
            }}
            size='small'
            label={t('Phone Number')}
            // value={values.phone}
            id='prefixnumber'
            // onChange={(value) => setFieldValue('phone', value)}
            //                 value={
            //       values.phone
            //         ? values.phone.prefix + values.phone.number
            //         : ''
            //     }
            value={
              values.phone ? values.phone.prefix + values.phone.number : ''
            }
            onChange={(_, inputInfo) => {

              setFieldValue('phone', {
                prefix: '+' + inputInfo.countryCallingCode,
                number: inputInfo.nationalNumber,
              });
            }}
            onBlur={handleBlur}
            required
          />
          {errors.phone?.number && touched.phone?.number && (
            <ErrorTitle>{errors.phone?.number}</ErrorTitle>
          )}
          <Grid item>
            <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
              {t('Category')}
            </Body2>
            <Select
              fullWidth
              value={values.category ?? ''}
              onChange={(e) => setFieldValue('category', e.target.value)}
              required
            >
              {categories?.data?.results?.map((i) => (
                <MenuItem key={i.id} value={i.id}>{i.name}</MenuItem>
              ))}
            </Select>

            <Body2
              onClick={() => setManageCategoryModal(true)}
              mt={1}
              sx={{ color: '#5546A0', cursor: 'pointer' }}
            >
              {t('Manage Category')}
            </Body2>
          </Grid>
          {errors.category && touched.category && (
            <ErrorTitle>{errors.category}</ErrorTitle>
          )}
          <Grid item>
            <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
              {t('User Type')}
            </Body2>
            <Select

              fullWidth
              value={values.userType ?? 'normal'}
              onChange={(e) => {
                setFieldValue('userType', e.target.value);
              }}
            >
              {[
                { value: 'normal', lable: 'Normal' },
                { value: 'admin', lable: 'Admin' },
              ].map((userType, i) => (
                <MenuItem key={i} value={userType.value}>{userType.lable}</MenuItem>
              ))}
            </Select>
          </Grid>

          <InputText
            size='small'
            label={t('Time clock pin')}
            value={values.timeClockPin ?? ''}
            id='timeClockPin'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.timeClockPin && touched.timeClockPin && (
            <ErrorTitle>{errors.timeClockPin}</ErrorTitle>
          )}
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                sx={{ mr: 2 }}
                size='medium'
                checked={values.isServiceProvider ?? false}
                onChange={(e) =>
                  setFieldValue('isServiceProvider', e.target.checked ?? false)
                }

              />
            }
            label={t('Is service provider')}
          />

          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                sx={{ mr: 2 }}
                size='medium'
                checked={values.enableOnlineBooking ?? false}
                onChange={(e) => {
                  setFieldValue(
                    'enableOnlineBooking',
                    e.target.checked ?? false
                  );
                }}

              />
            }
            label={t('Enable in online booking')}
          />

          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                sx={{ mr: 2 }}
                size='medium'
                checked={values.requireCreditCard ?? false}
                onChange={(e) => {
                  setFieldValue('requireCreditCard', e.target.checked ?? false);
                }}

              />
            }
            label={t('Require a credit card in online booking')}
          />
          <ButtonBase sx={{ justifyContent: 'start' }}>
            <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
              {t('Additional Option')}
            </Body1>
          </ButtonBase>
          <Body2 mb={-2} fontSize={14} sx={{ color: '#101010' }}>
            {t('Gender')}
          </Body2>
          <Select
            fullWidth
            value={values.gender ?? 'male'}
            onChange={(e) => setFieldValue('gender', e.target.value)}
          >
            {[
              { value: 'male', lable: t('male') },
              { value: 'female', lable: t('female') },
            ].map((gender, i) => (
              <MenuItem key={i} value={gender.value}>{gender.lable}</MenuItem>
            ))}
          </Select>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 500,
            }}
          >
            {t(
              'Turn off this setting if you don’t want to collect credit cards for services booked with this employee online.'
            )}
          </Body2>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              pt: 2.5,
            }}
          >
            <Button
              variant='outlined'
              onClick={handleClick}
            >
              {t('Cancel')}
            </Button>
            <Button
              loading={loading}
              sx={{ px: 3 }}
              variant='contained'
              type='submit'
              disabled={isSubmitting}
              // onClick={handleCreate}
            >
              {props?.edit ? t('Save') : t('Create')}
            </Button>
          </Box>
        </Box>
      </Box>
      <ManageCategoryModal
        open={manageCategoryModal}
        onClose={() => setManageCategoryModal(false)}
        type='employee'
      />
      <AddCategoryModal
        open={addCategoryModal}
        onClose={() => setAddCategoryModal(false)}
        type='employee'
      />
      <EditCatModal
        open={editCategoryModal}
        onClose={() => setEditCategoryModal(false)}
        type='employee'
      />
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete category ${selectedCat?.name}`}
        isOpen={deleteCategoryModal}
        onClose={() => setDeleteCategoryModal(false)}
        onCancel={() => setDeleteCategoryModal(false)}
        onSubmit={handleDeleteCat}
        cancelText='Cancel'
        submitText='Delete'
      />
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

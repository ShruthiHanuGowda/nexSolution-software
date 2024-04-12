import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { Select } from '@mui/material';
import { useTheme } from '@mui/system';
import { useGetBranchesQuery } from 'apis/Branch/branchApis';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import {} from 'apis/Service/serviceApi';
import {
  useCreateServiceMutation,
  useGetServiceDetailsQuery,
  useUpdateServiceMutation,
} from 'apis/Service/serviceApis';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import { ServiceSchema } from 'schemas';
import * as yup from 'yup';

import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
} from '@flyksoft/design/components';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ROUTES } from '@flyksoft/routes/router';
export interface Time {
  isActive: boolean;
  start: number;
  end: number;
}

export interface Service {
  code: string | null;
  name: string | null;
  description: string | null;
  category: string | null;
  duration: number;
  price: number | null;
  branches: string[] | null;
  vat: string | null;
  loyaltyPoint: number;
  processingTime: Time;
  bufferTime: Time;
  image: null;
}
const initialState = {
  code: null,
  name: null,
  description: null,
  category: null,
  duration: null,
  price: null,
  branches: null,
  vat: null,
  loyaltyPoint: 0,
  processingTime: {
    isActive: false,
    start: 0,
    end: 0,
  },
  bufferTime: {
    isActive: false,
    start: 0,
    end: 0,
  },
  image: null,
};
export const serviceStateAtom = atom<Service>(initialState);

export const AddService = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [serviceState, setServiceState] = useAtom(serviceStateAtom);

  const [proccesingTime, setProccesingTime] = useState<boolean>(false);

  const [bufferTime, setBufferingTime] = useState<boolean>(false);

  const { id } = useParams();

  const { data: serviceDetail } = useGetServiceDetailsQuery(id);

  const { data: categories } = useFetchCategoriesQuery(BRANCH_ID, 'service');

  const { data: vats } = useGetVatsQuery(BRANCH_ID);
  const { data: branches } = useGetBranchesQuery(BRANCH_ID);

  const createServiceMutation = useCreateServiceMutation(BRANCH_ID);

  const updateServiceMutation = useUpdateServiceMutation(BRANCH_ID);

  const schema = yup
    .object({
      code: yup.string().required('required'),
      name: yup.string().required('required'),
      description: yup.string().required('required'),
      category: yup.string().required('required'),
      duration: yup
        .number()
        .required('required')
        .typeError('Duration must be a number'),
      price: yup
        .number()
        .required('required')
        .typeError('Price must be a number'),
      branches: yup.array().of(yup.string().required()),
      // branches: yup
      //   .array()
      //   .of(yup.string().required())
      //   .notOneOf([null], 'Branches cannot be null'),
      vat: yup.string().required('required'),
    })
    .required();

  const {
    handleSubmit,
    control,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onBlur',
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (serviceDetail) {
      const newState = {
        code: serviceDetail.code,
        name: serviceDetail.name,
        description: serviceDetail.description,
        category: serviceDetail.category.id,
        duration: serviceDetail.duration,
        price: serviceDetail.price,
        branches: serviceDetail?.branches?.map((branch) => branch.id),
        vat: serviceDetail?.vat?.id,
        loyaltyPoint: serviceDetail.loyaltyPoint,
        processingTime: serviceDetail.processingTime,
        bufferTime: serviceDetail.bufferTime,
        image: null,
      };
      setServiceState(newState);
      reset(newState);
      clearErrors();
    }
  }, [serviceDetail, reset, clearErrors]);

  const handleInputChange = (e) => {
    setServiceState((oldState) => ({
      ...oldState,
      [e.target.name]: e.target.value,
    }));
    clearErrors(e.target.name);
  };

  const isInEditMode = location.pathname.includes('/edit');

  function handleProccesChange() {
    setProccesingTime(!proccesingTime);
  }

  function handleBufferingTime() {
    setBufferingTime(!bufferTime);
  }
  const containerStyles = {
    m: isInEditMode ? 0 : { sm: 2, md: 2, lg: 5 },
    mr: isInEditMode ? 0 : { sm: 0, md: 0, lg: 15 },
    ml: isInEditMode ? 0 : { xl: 5, lg: 0 },
    p: 2,
    lg: isInEditMode ? 8 : null,
    sx: {
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: isInEditMode ? 'auto' : '600px',
      [theme.breakpoints.down('sm')]: {
        width: isInEditMode ? 'auto' : '600px', // Adjust as needed for screens under 800px
      },
    },
    direction: 'column',
  };

  const onSubmit = () => {
    if (isInEditMode) {
      updateServiceMutation({ ...serviceState, id });
    } else {
      createServiceMutation.mutate(serviceState);
    }
    setServiceState(initialState);
  };
  const requiredError = (
    <Body2
      sx={{
        color: '#D50000',
        fontWeight: 500,
        fontSize: '12px',
      }}
      mb={1}
    >
      !required
    </Body2>
  );

  const {
    values,
    errors: errors2,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit: handleSubmit2,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      code: '',
      name: '',
      description: '',
      category: '',
      duration: 0,
      price: '',
      branches: '',

      vat: '',
    },
    validationSchema: ServiceSchema,
    onSubmit,
  });
  return (
    <Grid {...containerStyles} direction='column'>
      <form autoComplete='off' noValidate onSubmit={handleSubmit(onSubmit)}>
        <Grid item mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: '20px',
            }}
            mb={2}
          >
            New Service
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Service Code
            </Body2>
            <Controller
              name='code'
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  value={serviceState.code}
                  onChange={(e) => {
                    handleInputChange(e);
                    field.onChange(e); // Pass the change back to react-hook-form
                  }}
                  size='small'
                  placeholder='Enter your service code'
                  helperText={errors?.code?.message}
                  error={!!errors?.code}
                />
              )}
            />
          </Grid>

          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Service Name
            </Body2>
            <Controller
              name='name'
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  value={serviceState.name}
                  onChange={(e) => {
                    handleInputChange(e);
                    field.onChange(e);
                  }}
                  size='small'
                  placeholder='e.g. Long Cut'
                  helperText={errors?.name?.message}
                  error={!!errors?.name}
                />
              )}
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Description
            </Body2>
            <Controller
              name='description'
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  value={serviceState.description}
                  onChange={(e) => {
                    handleInputChange(e);
                    field.onChange(e);
                  }}
                  size='small'
                  placeholder='Enter your description'
                  helperText={errors?.description?.message}
                  error={!!errors?.description}
                />
              )}
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Category Name
            </Body2>
            <Controller
              name='category'
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={
                    categories?.results.find(
                      (cat) => cat.id === serviceState.category
                    )?.name || ''
                  }
                  onChange={(e) => {
                    const selectedCategoryName = e.target.value;
                    const selectedCategory = categories?.results?.find(
                      (cat) => cat.name === selectedCategoryName
                    );
                    setServiceState((oldState) => ({
                      ...oldState,
                      category: selectedCategory?.id as string,
                    }));
                    field.onChange(e);
                  }}
                  // label='Select Category'
                  // showLabel={false}
                  fullWidth
                  helperText={errors?.category?.message}
                  error={!!errors?.category}
                >
                  {categories?.results?.map(
                    (cat: { name: string; id: string }) => (
                      <MenuItem id={cat.id} value={cat.name}>
                        {cat.name}
                      </MenuItem>
                    )
                  )}
                </Select>
              )}
            />
            {errors?.category && requiredError}

            <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
              >
                Add Category
              </Body2>
            </Box>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Duration
            </Body2>
            <Controller
              name='duration'
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  value={serviceState.duration}
                  onChange={(e) => {
                    handleInputChange(e);
                    field.onChange(e);
                  }}
                  size='small'
                  placeholder='Enter Duration in min'
                  name='duration'
                  helperText={errors?.duration?.message}
                  error={!!errors?.duration}
                />
              )}
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Price
            </Body2>
            <Controller
              name='price'
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  value={serviceState.price}
                  onChange={(e) => {
                    setServiceState((oldState) => ({
                      ...oldState,
                      price: e.target.value,
                    }));
                    clearErrors('price');
                    field.onChange(e.target.value);
                  }}
                  size='small'
                  placeholder='AED 35.00'
                  name='price'
                  helperText={errors?.price?.message}
                  error={!!errors?.price}
                />
              )}
            />
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={proccesingTime}
                  onChange={handleProccesChange}
                  name='processing'
                />
              }
              label='Has processing time'
            />
          </Grid>
          {proccesingTime ? (
            <>
              <Grid item mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Processing time
                </Body2>
                <Select
                  value={serviceState.processingTime.start}
                  onChange={(value) => {
                    setServiceState((oldState) => ({
                      ...oldState,
                      processingTime: {
                        ...oldState.processingTime,
                        isActive: true,
                        start: value,
                      } as Time,
                    }));
                  }}
                  defaultValue='0'
                  fullWidth
                >
                  {[
                    { value: 15, lable: '15 min' },
                    { value: 30, lable: '30 min' },
                    { value: 45, lable: '45 min' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item mb={2}>
                {' '}
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Finish time
                </Body2>
                <Select
                  value={serviceState.processingTime.end}
                  onChange={(value) => {
                    setServiceState((oldState) => ({
                      ...oldState,
                      processingTime: {
                        ...oldState.processingTime,
                        end: value,
                      } as any,
                    }));
                  }}
                  defaultValue='0'
                  fullWidth
                >
                  {[
                    { value: 15, lable: '15 min' },
                    { value: 30, lable: '30 min' },
                    { value: 45, lable: '45 min' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </>
          ) : null}
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={bufferTime}
                  onChange={handleBufferingTime}
                  name='buffer time'
                />
              }
              label='Has buffer time'
            />
          </Grid>
          {bufferTime ? (
            <>
              <Grid item mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Before buffer time
                </Body2>
                <Select
                  value={serviceState.bufferTime.start}
                  onChange={(value) => {
                    setServiceState((oldState) => ({
                      ...oldState,
                      bufferTime: {
                        ...oldState.bufferTime,
                        isActive: true,
                        start: value,
                      } as any,
                    }));
                  }}
                  defaultValue='0'
                  fullWidth
                >
                  {[
                    { value: 15, lable: '15 min' },
                    { value: 30, lable: '30 min' },
                    { value: 45, lable: '45 min' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item mb={2}>
                {' '}
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  After buffer time
                </Body2>
                <Select
                  value={serviceState.bufferTime.end}
                  onChange={(value) => {
                    setServiceState((oldState) => ({
                      ...oldState,
                      bufferTime: {
                        ...oldState.bufferTime,
                        isActive: true,
                        end: value,
                      } as any,
                    }));
                  }}
                  defaultValue='0'
                  fullWidth
                >
                  {[
                    { value: 15, lable: '15 min' },
                    { value: 30, lable: '30 min' },
                    { value: 45, lable: '45 min' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </>
          ) : null}
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Vat
            </Body2>
            <Controller
              name='vat'
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={
                    vats?.results.find((vat) => vat.id === serviceState?.vat)
                      ?.amount || ''
                  }
                  onChange={(e) => {
                    const selectedVatAmount = e.target.value;
                    const selectedVat = vats?.results?.find(
                      (vat) => vat.amount === selectedVatAmount
                    );
                    setServiceState((oldState) => ({
                      ...oldState,
                      vat: selectedVat?.id as string,
                    }));
                    field.onChange(e);
                  }}
                  defaultValue='5'
                  fullWidth
                  // label='Select Vat'
                  // showLabel={false}
                  helperText={errors?.vat?.message}
                  error={!!errors?.vat}
                >
                  {vats?.results?.map((vat) => (
                    <MenuItem key={vat.id} value={vat.amount}>
                      {vat.amount}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors?.vat && requiredError}
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              loyalty points
            </Body2>
            <InputText
              size='small'
              placeholder='e.g. 10'
              value={serviceState.loyaltyPoint}
              onChange={(e) => {
                setServiceState((oldState) => ({
                  ...oldState,
                  loyaltyPoint: Number(e.target.value),
                }));
              }}
              name='loyaltyPoint'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Branch
            </Body2>
            <Controller
              name='branches'
              control={control}
              render={({ field }) => (
                <Select
                  value={
                    branches?.results.find((branch) => {
                      const isMatch = branch.id === serviceState?.branches?.[0];
                      return isMatch;
                    })?.name || ''
                  }
                  // label='Select Branch'
                  onChange={(e) => {
                    const selectedBranchName = e.target.value;
                    const selectedBranch = branches?.results?.find(
                      (branch) => branch.name === selectedBranchName
                    );
                    setServiceState((oldState) => ({
                      ...oldState,
                      branches: [selectedBranch?.id],
                    }));
                    field.onChange(e);
                  }}
                  // showLabel={false}
                  placeholder='Select Branch'
                  fullWidth
                  helperText={errors?.branches?.message}
                  error={!!errors?.branches}
                >
                  {branches?.results?.map((branch) => (
                    <MenuItem key={branch.id} value={branch.name}>
                      {branch.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.branches && requiredError}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button
              variant='outlined'
              onClick={() => {
                setServiceState(initialState);
                if (isInEditMode) {
                  navigate(-1);
                } else {
                  navigate('/en/services');
                }
              }}
            >
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              type='submit'
            >
              {isInEditMode ? 'Save' : 'Create'}
            </Button>
          </Box>
        </Grid>
      </form>
    </Grid>
  );
};

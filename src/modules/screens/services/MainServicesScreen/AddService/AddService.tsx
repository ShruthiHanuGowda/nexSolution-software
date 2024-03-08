import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/system';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import {} from 'apis/Service/serviceApi';
import {
  useCreateServiceMutation,
  useGetServiceDetailsQuery,
  useUpdateServiceMutation,
} from 'apis/Service/serviceApis';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { atom, useAtom } from 'jotai';

import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
  Select,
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
  code: string;
  name: string;
  description: string;
  category: string;
  duration: number;
  price: number;
  branches: string[];
  vat: string;
  loyaltyPoint: number;
  processingTime: Time;
  bufferTime: Time;
  image: null;
}
const initialState = {
  code: '',
  name: '',
  description: '',
  category: '',
  duration: 0,
  price: 0,
  branches: [],
  vat: '',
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

  const createServiceMutation = useCreateServiceMutation(BRANCH_ID);

  const updateServiceMutation = useUpdateServiceMutation();
  // updateServiceMutation({ updatedService: serviceState, serviceId: id! });

  console.log('serviceState', serviceState);
  console.log('serviceDetail', serviceDetail);
  useEffect(() => {
    if (serviceDetail) {
      setServiceState({
        code: serviceDetail.code,
        name: serviceDetail.name,
        description: serviceDetail.description,
        category: serviceDetail.category.id,
        duration: serviceDetail.duration,
        price: serviceDetail.price,
        branches: serviceDetail?.branches?.map((branch) => branch.id),
        vat: serviceDetail.id,
        loyaltyPoint: serviceDetail.loyaltyPoint,
        processingTime: serviceDetail.processingTime,
        bufferTime: serviceDetail.bufferTime,
        image: null,
      });
    }
  }, [serviceDetail]);

  const handleInputChange = (e) => {
    setServiceState((oldState) => ({
      ...oldState,
      [e.target.name]: e.target.value,
    }));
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

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (isInEditMode) {
      updateServiceMutation({ ...serviceState, id });
    } else {
      createServiceMutation.mutate(serviceState);
      setServiceState(initialState);
    }
  };
  return (
    <>
      <Grid {...containerStyles} direction='column'>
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
              Service ID
            </Body2>
            <InputText
              value={serviceState.code}
              onChange={handleInputChange}
              size='small'
              placeholder='Enter your service id'
              name='code'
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
            <InputText
              value={serviceState.name}
              onChange={handleInputChange}
              size='small'
              placeholder='e.g. Long Cut'
              name='name'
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
            <InputText
              value={serviceState.description}
              onChange={handleInputChange}
              size='small'
              placeholder='Enter your description'
              name='description'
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
            <Select
              value={
                categories?.results.find(
                  (cat) => cat.id === serviceState.category
                )?.name || ''
              }
              onChange={(value) => {
                const selectedCategoryName = value;
                const selectedCategory = categories?.results?.find(
                  (cat) => cat.name === selectedCategoryName
                );
                setServiceState((oldState) => ({
                  ...oldState,
                  category: selectedCategory?.id as string,
                }));
              }}
              defaultValue='select category'
              fullWidth
              name='category'
            >
              {categories?.results?.map((cat: { name: string; id: string }) => (
                <MenuItem id={cat.id} value={cat.name}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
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
            <Select
              value={serviceState.duration}
              onChange={(value) => {
                setServiceState((oldState) => ({
                  ...oldState,
                  duration: value as number,
                }));
              }}
              defaultValue='0'
              fullWidth
              name='duration'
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
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Price
            </Body2>
            <InputText
              value={serviceState.price}
              onChange={(e) => {
                setServiceState((oldState) => ({
                  ...oldState,
                  price: Number(e.target.value),
                }));
              }}
              size='small'
              placeholder='AED 35.00'
              name='price'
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
            <Select
              value={
                vats?.results.find((vat) => vat.id === serviceState.vat)
                  ?.name || ''
              }
              onChange={(value) => {
                const selectedVatAmount = value;
                const selectedVat = vats?.results?.find(
                  (vat) => vat.amount === selectedVatAmount
                );
                setServiceState((oldState) => ({
                  ...oldState,
                  vat: selectedVat?.id as string,
                }));
              }}
              defaultValue='5'
              fullWidth
            >
              {vats?.results?.map((vat) => (
                <MenuItem key={vat.id} value={vat.amount}>
                  {vat.amount}
                </MenuItem>
              ))}
            </Select>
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
            <Select
              value={serviceState.branches}
              //Todo: add dynamic branches
              onChange={(value) => {
                setServiceState((oldState) => ({
                  ...oldState,
                  branches: ['65b210a44d8776c7e1c87ed2'],
                }));
              }}
              defaultValue='beautiful minds salon'
              fullWidth
            >
              {[
                {
                  value: '65b210a44d8776c7e1c87ed2',
                  lable: 'beautiful minds salon1',
                },
                {
                  value: '65b210a44d8776c7e1c87ed2',
                  lable: 'beautiful minds salon2',
                },
                {
                  value: '65b210a44d8776c7e1c87ed2',
                  lable: 'beautiful minds salon3',
                },
              ].map((i) => (
                <MenuItem value={i.lable}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button
              variant='outlined'
              onClick={() => {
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
              onClick={handleSubmit}
            >
              {isInEditMode ? 'Save' : 'Create'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

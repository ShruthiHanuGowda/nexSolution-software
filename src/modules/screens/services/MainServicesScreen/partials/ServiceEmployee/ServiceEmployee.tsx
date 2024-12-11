import { Input, Typography, useTheme } from '@mui/material';
import { useEnableAllServiceEmployees } from 'apis/Employee/EmployeeApis';
import {
  ServiceEmployeesDetailsResponse,
  useGetAllEmployeeQueryUpdated,
  useGetServiceEmployees,
  useUpdateEmployeesService
} from 'apis/Service/serviceApis';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { InputText } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { SearchSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Skeleton } from '@mui/material';
import { useSetAtom } from 'jotai';
import { useDebounce } from 'react-use';
import { globalSuccessAtom } from 'store/jotai/globalAtom';
const SelectAllModal = lazy(() => import('./SelectAllModal'));

export const ServiceEmployee = () => {
  const location = useLocation();
  const segments = location.pathname.split('/');
  const extractedId = segments[segments.length - 2];
  const [query, setQuery] = useState('');
  const [openSelectAll, setOpenSelectAll] = useState<boolean>(false);
  const { dataResult: searchedEmployees, isLoading: isLoadingSearchedEmployees }: any = useGetAllEmployeeQueryUpdated(query, extractedId);   //to search the employee


  const { id } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isLoading, data: servicesEmployee } = useGetServiceEmployees(id!);
  const theme = useTheme();
  const updateEmployeeServiceMutation = useUpdateEmployeesService();
  const setSuccess = useSetAtom(globalSuccessAtom);
  const [state, setState] = useState<ServiceEmployeesDetailsResponse['results']>([]);
  const [updateList, setUpdateList] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const enableAllService = useEnableAllServiceEmployees(id!);



  useEffect(() => {
    setState(servicesEmployee?.results as any[])
  }, [servicesEmployee]);

  const toggleActiveService = (employeeId: string, isActive: boolean) => {
    setUpdateList([...updateList, employeeId]);
    let newState = state.map(s => {
      if (s?.employee?.id == employeeId) {
        s.isActive = isActive;
      }
      return s
    });

    setState(newState);
  };

  const toggleEnableOnlineBooking = (employeeId: string, enableOnlineBooking: boolean) => {
    setUpdateList([...updateList, employeeId]);
    let newState = state.map(s => {
      if (s?.employee?.id == employeeId) {
        s.enableOnlineBooking = enableOnlineBooking;
      }
      return s
    });

    setState(newState);
  };

  const [visibleAdditionalOptions, setVisibleAdditionalOptions] = useState<any[]>([]);

  const toggleAdditionalOptionsVisibility = (employeeId) => {
    setVisibleAdditionalOptions((prevState: any[]) => {
      if (prevState.includes(employeeId)) {
        // If the ID is already in the array, remove it
        return prevState.filter((id) => id !== employeeId);
      } else {
        // If the ID is not in the array, add it
        return [...prevState, employeeId];
      }
    });
  };

  const handleDurationChange = (e, employee) => {
    const newDuration = Number(e.target.value);
    setUpdateList([...updateList, employee?.employee?.id]);


    let newState = state.map(s => {
      if (s?.employee?.id == employee?.employee?.id) {
        s.duration = newDuration;
      }
      return s
    });

    setState(newState);
  };

  const handlePriceChange = (e, employee) => {

    const newPrice = Number(e.target.value);
    setUpdateList([...updateList, employee?.employee?.id]);

    let newState = state.map(s => {
      if (s?.employee?.id == employee?.employee?.id) {
        s.price = newPrice;
      }
      return s
    });

    setState(newState);

  };

  useDebounce(async () => {
    if (!updateList.length) {
      return;
    }
    try {
      setLoading(true);
      for await (const item of (state ?? [])) {
        if (updateList.includes(item.employee.id)) {
          await updateEmployeeServiceMutation.mutateAsync({
            employeeId: item?.employee?.id,
            updatedService: {
              items: [
                {
                  isActive: item.isActive,
                  enableOnlineBooking: item.enableOnlineBooking,
                  price: item.price,
                  duration: item.duration,
                  processingTime: item.processingTime,
                  finishingTime: item.finishingTime,
                  service: id!,
                }
              ]
            }
            ,
          });
        }
      }

      setTimeout(() => {
        setLoading(false);
      }, 500)

      setSuccess("Successfully updated");

    } catch (error) {
      setTimeout(() => {
        setLoading(false);
      }, 500)
    }

    setUpdateList([]);
  }, 1000, [state]);


  return (
    <>
      <Suspense fallback={null}>
        <SelectAllModal
          ServiceId={id!}
          open={openSelectAll}
          onClose={() => setOpenSelectAll(false)}
          items={servicesEmployee?.results?.map(item => { return { id: item?.employee?.id, label: item?.employee?.name } })!} />
      </Suspense>

      <Grid
        container
        p={2}
        lg={8}
        sx={{
          width: '600px', // Default width for larger screens
          [theme.breakpoints.down('sm')]: {
            width: 'auto', // Set width to auto for screens under 800px
          },
        }}
        direction='column'
        spacing={2}
      >
        <Box
          sx={{
            display: 'flex',           // Use flexbox to align items
            alignItems: 'center',     // Center items vertically
            justifyContent: 'space-between', // Space between items
            mb: 2                      // Margin at the bottom
          }}
        >
          <InputText
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            size='tiny'
            sx={{
              width: '200px',
              flexGrow: 1, // Allow input to grow and fill available space
              '& .MuiInputBase-root': {
                borderRadius: (theme) => theme.spacing(1.9),
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            placeholder={t('Search Employee name')}
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
            inputProps={{
              'aria-label': t('Search service'), // Accessibility improvement
            }}
          />
          <Typography
            fontWeight={600}
            sx={{
              ml: 2, // Add some left margin for spacing
              color: (theme) => theme.palette.primary.main,
              cursor: 'pointer',
              width: "100px"
            }}
            fontSize={{ lg: 16, xs: 14 }}
            onClick={() => setOpenSelectAll(true)}
          >
            {t('Select all')}
          </Typography>

        </Box>
        {
          isLoading && (
            <>
              <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ mt: 1 }} />
              <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ mt: 1 }} />
              <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ mt: 1 }} />
            </>
          )
        }
        {
          !isLoading && (searchedEmployees?.results?.some(employee => 'employee' in employee) ? searchedEmployees?.results : (state?.length > 0 ? state : []))?.map((employee) => {
            return ( // Return the JSX directly
              <Grid
                container
                direction='column'
                p={2}
                sx={{
                  backgroundColor: (theme: any) => theme.palette.background.paper,
                  border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                  borderRadius: (theme: any) => theme.spacing(2.5),
                }}
                mb={2}
                key={employee?.employee?.id}
              >
                <Grid item mb={4}>
                  <FormControlLabel
                    disabled={loading}
                    sx={{
                      '& .MuiTypography-root': {
                        fontSize: '16px',
                        fontWeight: 600,
                      },
                    }}
                    control={
                      <Switch
                        disabled={loading}
                        checked={employee?.isActive}
                        onChange={(e) =>
                          toggleActiveService(employee?.employee?.id, e?.target?.checked ?? false)
                        }
                        name='employeeStatus'
                      />
                    }
                    label={employee?.employee?.name}
                  />
                </Grid>
                <Grid container justifyContent='space-between' direction='row' mb={4}>
                  <Grid item ml={6}>
                    <Body2 fontSize={16} fontWeight={500}>
                      {t('Duration')}
                    </Body2>
                  </Grid>
                  <Grid item>
                    <Input
                      disabled={loading}
                      type='number'
                      inputProps={{
                        min: 0,
                      }}
                      value={employee?.duration}
                      onChange={(e) => handleDurationChange(e, employee)}
                      sx={{
                        '& .MuiInputBase-root': { border: 'none' },
                        paddingLeft: '16px',
                        fontSize: '16px',
                        width: '80px',
                        fontWeight: 500,
                      }}
                    />
                  </Grid>
                </Grid>
                <Grid container justifyContent='space-between' mb={4}>
                  <Grid item ml={6}>
                    <Body2 fontSize={16} fontWeight={500}>
                      {t('Price')}
                    </Body2>
                  </Grid>
                  <Grid item>
                    <Input
                      disabled={loading}
                      type='number'
                      value={employee.price}
                      onChange={(e) => handlePriceChange(e, employee)}
                      sx={{
                        '& .MuiInputBase-root': { border: 'none' },
                        paddingLeft: '16px',
                        fontSize: '16px',
                        width: '80px',
                        fontWeight: 500,
                      }}
                    />
                  </Grid>
                </Grid>
                {!visibleAdditionalOptions?.includes(employee?.employee?.id) ? (
                  <Grid item ml={6}>
                    <Body2
                      fontWeight={500}
                      sx={{
                        color: (theme) => theme.palette.primary.main,
                        cursor: 'pointer',
                      }}
                      fontSize={16}
                      onClick={() => {
                        toggleAdditionalOptionsVisibility(employee?.employee?.id);
                      }}
                    >
                      {t('Additional Option')}
                    </Body2>
                  </Grid>
                ) : null}
                {visibleAdditionalOptions?.includes(employee?.employee?.id) ? (
                  <Grid id='additional' container direction='row'>
                    <Grid
                      item
                      lg={12}
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}
                      mt={2}
                      ml={6}
                    >
                      <Body2 fontSize={15} fontWeight={500}>
                        {t('Enable in online booking')}
                      </Body2>
                      <FormControlLabel
                        label=" "
                        disabled={loading}
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: '16px',
                            fontWeight: 600,
                          },
                        }}
                        control={
                          <Switch
                            disabled={loading}
                            checked={employee?.enableOnlineBooking}
                            onChange={(e) =>
                              toggleEnableOnlineBooking(employee?.employee?.id, e.target.checked ?? false)
                            }
                            name='enableOnlineBooking'
                          />
                        }
                      />
                    </Grid>
                    <Grid
                      item
                      lg={12}
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}
                      mt={3}
                      ml={6}
                    >
                      <Body2 fontSize={15} fontWeight={500}>
                        {t('Online booking')}
                      </Body2>
                      <Body2
                        fontWeight={600}
                        fontSize={14}
                        sx={{ color: '#5546A0', cursor: 'pointer' }}
                      >
                        {t('Direct link')}
                      </Body2>
                    </Grid>
                  </Grid>
                ) : null}
              </Grid>
            );
          })
        }

        <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
          <AddSquare
            style={{ cursor: 'pointer' }}
            onClick={() => { }}
          />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            fontSize={15}
            fontWeight={500}
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
            onClick={() => navigate('/en/employees/add')}
          >
            {t('Add New Employee')}
          </Body2>
        </Box>
      </Grid></>
  );
};

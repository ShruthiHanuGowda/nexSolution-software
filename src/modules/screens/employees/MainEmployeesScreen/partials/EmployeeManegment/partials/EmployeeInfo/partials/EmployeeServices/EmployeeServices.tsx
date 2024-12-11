import {
  Body2,
  Box,
  FormControlLabel,
  Grid,
  Input,
  InputText,
  Switch
} from '@flyksoft/design';
import { SearchSvg } from '@flyksoft/icons/svg';
import { Skeleton, Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  // useEnableAllEmployeesService,
  useGetAllServiceQueryUpdated,
  useGetEmployeeServices
} from 'apis/Employee/EmployeeApis';
import { useUpdateEmployeesService } from 'apis/Service/serviceApis';
import { useSetAtom } from 'jotai';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useParams } from 'react-router-dom';
import { useDebounce } from 'react-use';
import { globalSuccessAtom } from 'store/jotai/globalAtom';
const SelectAllModal = lazy(() => import('./SelectAllModal'));

export const EmployeeServices = () => {
  const location = useLocation();
  const segments = location.pathname.split('/');
  // const extractedId = segments[segments.length - 1];
  const matches = useMediaQuery('(max-width:450px)');
  const { id } = useParams();
  const { data: employeeServices, isLoading } = useGetEmployeeServices(id!);
  const [query, setQuery] = useState('');
  const { dataResult: searchedEmployees, isLoading: isLoadingSearchedEmployees }: any = useGetAllServiceQueryUpdated(query);
  const updateEmployeeServiceMutation = useUpdateEmployeesService();
  const { t } = useTranslation();
  const [visibleAdditionalOptions, setVisibleAdditionalOptions] = useState([]);
  const [openSelectAll, setOpenSelectAll] = useState<boolean>(false);
  // const enableAllService = useEnableAllEmployeesService(id!);

  const toggleAdditionalOptionsVisibility = (serviceId: string) => {
    setVisibleAdditionalOptions((prevState: any) => {
      if (prevState.includes(serviceId as never)) {
        // If the ID is already in the array, remove it
        return prevState.filter((id: string) => id !== serviceId);
      } else {
        // If the ID is not in the array, add it
        return [...prevState, serviceId];
      }
    });
  };

  const [state, setState] = useState<any[]>([]);
  const [updateList, setUpdateList] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const setSuccess = useSetAtom(globalSuccessAtom);
  useEffect(() => {
    setState(employeeServices?.results as any[])
  }, [employeeServices]);


  const toggleActive = (serviceId: string, isActive: boolean) => {
    setUpdateList([...updateList, serviceId]);
    let newState = state.map(s => {
      for (const service of s.services) {

        if (service?.service?.id == serviceId) {
          service.isActive = isActive;
        }
      }
      return s
    });

    setState(newState);
  };

  const toggleEnableOnlineBooking = (serviceId: string, enableOnlineBooking: boolean) => {
    setUpdateList([...updateList, serviceId]);
    let newState = state.map(s => {
      for (const service of s.services) {

        if (service?.service?.id == serviceId) {
          service.enableOnlineBooking = enableOnlineBooking;
        }
      }
      return s
    });

    setState(newState);
  };

  const handleDurationChange = (e, item) => {
    const newDuration = Number(e.target.value);
    setUpdateList([...updateList, item?.service?.id]);
    let newState = state.map(s => {
      for (const service of s.services) {

        if (service?.service?.id == item?.service?.id) {
          service.duration = newDuration;
        }
      }
      return s;
    });
    setState(newState);

  };


  const handlePriceChange = (e, item) => {
    const newPrice = Number(e.target.value);
    setUpdateList([...updateList, item?.service?.id]);
    let newState = state.map(s => {
      for (const service of s.services) {

        if (service?.service?.id == item.service.id) {
          service.price = newPrice;
        }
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
        for (const service of item.services) {

          if (updateList.includes(service.service.id)) {
            await updateEmployeeServiceMutation.mutateAsync({
              employeeId: id!,
              updatedService: {
                items: [
                  {
                    isActive: service.isActive,
                    enableOnlineBooking: service.enableOnlineBooking,
                    price: service.price,
                    duration: service.duration,
                    processingTime: service.processingTime,
                    finishingTime: service.finishingTime,
                    service: service.service.id!,
                  }
                ]
              }
              ,
            });
          }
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
          EmployeeId={id!}
          open={openSelectAll}
          onClose={() => setOpenSelectAll(false)}
          items={searchedEmployees?.results?.map(item => { return { id: item.id, label: item.name } })} />
      </Suspense>


      {isLoading &&
        <Box>
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />

        </Box>
      }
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
            maxWidth: '450px',
            paddingLeft: "15px",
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
          placeholder={t('Search service')}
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
            display: 'flex',
            justifyContent: 'end',
            mr: 3,
            color: (theme) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          fontSize={{ lg: 16, xs: 14 }}
          onClick={() => setOpenSelectAll(true)}
        >
          {t('Select All')}
        </Typography>
      </Box>

      {
        !isLoading && (searchedEmployees?.results?.some(categoryName => 'categoryName' in categoryName) ? searchedEmployees?.results : (state?.length > 0 ? state : []))?.map((cat, i) => (
          <Box key={i}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mb: 2,
                ml: 2,
                mt: 2,
              }}
            >
              {/* <Body1 sx={{ fontWeight: 600 }}>{cat?.categoryName}</Body1> */}
              {/* <ButtonBase>
              <Body1
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  fontWeight: 600,
                }}
              >
                Enable All
              </Body1>
            </ButtonBase> */}
            </Box>
            {cat?.services?.map((item) => (
              <Grid
                container
                direction='column'
                p={2}
                sx={{
                  backgroundColor: (theme: any) => theme.palette.background.paper,
                  border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                  borderRadius: (theme: any) => theme.spacing(1.5),
                  width: 'auto',
                }}
                mb={2}
                mx={2}
                key={item?.service?.id}
              >
                <Grid item mb={4}>
                  <FormControlLabel
                    disabled={loading}
                    sx={{
                      '& .MuiTypography-root': {
                        fontSize: matches ? '14px' : '16px',
                        fontWeight: 600,
                      },
                    }}
                    control={
                      <Switch
                        disabled={loading}
                        value={item?.isActive}
                        checked={item?.isActive}
                        onChange={(e) => {
                          toggleActive(item.service.id!, e?.target?.checked ?? false);
                        }}
                        name='employeeStatus'
                      />
                    }
                    label={item?.service?.name}
                  />
                </Grid>
                <Grid
                  container
                  justifyContent='space-between'
                  direction='row'
                  mb={4}
                >
                  <Grid
                    item
                    ml={6}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Body2 fontSize={{ lg: 16, xs: 12 }} fontWeight={500}>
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
                      value={item?.duration}
                      onChange={(e) => handleDurationChange(e, item)}
                      sx={{
                        '&.MuiInputBase-root': { border: 'none' },
                        paddingLeft: '16px',
                        fontSize: '16px',
                        width: '80px',
                        fontWeight: 500,
                      }}
                    />
                  </Grid>
                </Grid>
                <Grid container justifyContent='space-between' mb={4}>
                  <Grid
                    item
                    ml={6}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Body2 fontSize={{ lg: 16, xs: 12 }} fontWeight={500}>
                      {t('Price')}
                    </Body2>
                  </Grid>
                  <Grid item>
                    <Input
                      disabled={loading}
                      type='number'
                      inputProps={{
                        min: 0,
                      }}
                      value={item?.price}
                      onChange={(e) => handlePriceChange(e, item)}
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
                {!visibleAdditionalOptions?.includes(item?.service?.id as never) ? (
                  <Grid item ml={6}>
                    <Body2
                      fontWeight={500}
                      sx={{
                        color: (theme) => theme.palette.primary.main,
                        cursor: 'pointer',
                      }}
                      fontSize={{ lg: 16, xs: 14 }}
                      onClick={() => {
                        toggleAdditionalOptionsVisibility(item?.service.id);
                      }}
                    >
                      {t('Additional Option')}
                    </Body2>
                  </Grid>
                ) : null}
                {visibleAdditionalOptions?.includes(item?.service?.id as never) ? (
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
                      <Body2 fontSize={{ lg: 15, xs: 12 }} fontWeight={500}>
                        {'Enable in online booking'}
                      </Body2>
                      <FormControlLabel
                        disabled={loading}
                        label=''
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: matches ? '12px' : '16px',
                            fontWeight: 600,
                          },
                        }}
                        control={
                          <Switch
                            disabled={loading}
                            checked={item?.enableOnlineBooking}
                            onChange={(e) => {
                              toggleEnableOnlineBooking(item.service.id!, e.target.checked ?? false);
                            }}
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
                      <Body2 fontSize={{ lg: 15, xs: 12 }} fontWeight={500}>
                        {t('Online booking')}
                      </Body2>
                      <Body2
                        fontWeight={600}
                        fontSize={{ lg: 14, xs: 12 }}
                        sx={{
                          color: '#5546A0',
                          cursor: 'pointer',
                          marginLeft: '.3rem',
                        }}
                      >
                        {t('Direct link')}
                      </Body2>
                    </Grid>
                  </Grid>
                ) : null}
              </Grid>
            ))}
          </Box>
        ))}

    </>
  );
};

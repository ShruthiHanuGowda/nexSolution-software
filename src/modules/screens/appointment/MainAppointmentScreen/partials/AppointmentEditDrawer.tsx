import { AppContext } from '@flyksoft/app/App';
import {
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import {
  AddSquare,
  ClockSvg,
  CloseSvg,
  MessageSvg,
  TrashSvg,
} from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { PersonSvg } from '@flyksoft/icons/svg/common/PersonSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
import {
  Autocomplete,
  Avatar,
  ListSubheader,
  Paper,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import {
  useGetAppointmentDetails,
  useUpdateAppointment,
} from 'apis/Appointment/AppointmentApi';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useGetEmployeesServiceSearch } from 'apis/Employee/EmployeeApis';
import dayjs from 'dayjs';
import {
  addMinutes,
  convertTimeToTimePicker,
  convertToDateString,
  formatDate,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { appintmentTimeAtom, appointmentAtom } from '../MainAppointmentScreen';
import ServiceEditComponent from './AppointmentEditDrawer/ServiceEditComponent';
import { appointmentInfoDrawerAtom } from './AppointmentInfoDrawer';
import { ExistAppointmentNotifyOnEditModal } from './WaitListDrawer/ExistAppointmentNotifyOnEditModal';
import AddNewCustomer from './WaitListDrawer/NewEntryWaitlist/AddNewCustomer';

export interface UpdateAppointmentRequest {
  bookAnyWay?: boolean | undefined;
  customer?: { label: string; id: string; phone: string; email: string | undefined; };
  date?: string | undefined;
  id?: string | undefined;
  note?: string;
  services: {
    customizations?: {
      customization?: string;
      selectedOptions?: {
        duration?: number;
        hasCommissionDeduction?: boolean;
        name?: string;
        price?: number;
        resource?: string;
        [property: string]: any;
      }[];
      [property: string]: any;
    }[];
    duration: number;
    employee: string;
    finishingTime?: number;
    price: number;
    processingTime?: number;
    resource?: string;
    service: string;
    startAt: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}
export const appointmentEditDrawerAtom = atom('');
export const appointmentEditInfoAtom = atom<UpdateAppointmentRequest | null>(null);

export const AppointmentEditDrawer = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [services, setServices] = useState<{
    category?: string;
    label: string;
    service: string;
    price: number;
    duration: number;
    employee: any;
    startAt: string;
  }[]>([]);

  const [appointmentEditDrawer, setAppointmentEditDrawer] = useAtom(
    appointmentEditDrawerAtom
  );
  const setAppointmentInfoDrawer = useSetAtom(appointmentInfoDrawerAtom);
  const { data: appointmentDetails } = useGetAppointmentDetails(
    appointmentEditDrawer
  );
  const [appointmentEditInfo, setAppointmentEditInfo] = useAtom(
    appointmentEditInfoAtom
  );
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const { data: customers } = useGetFilteredCustomer(customerFilter);
  const { showAddCustomer, setShowAddCustomer }: any = useContext(AppContext);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [serviceQuery, setServiceQuery] = useState(' ');
  const setAlert = useSetAtom(alertAtom);
  const timeInfo = useAtomValue(appintmentTimeAtom);

  const initialTime = convertTimeToTimePicker(
    appointmentDetails?.services[0]?.startAt!
  );
  const isoDate = appointmentDetails?.date ? new Date(appointmentDetails.date).toISOString() : null;
  const [date, setDate] = useState(dayjs(isoDate));
  const [startTime, setStartTime] = useState(initialTime);

  const { data: searchService } = useGetEmployeesServiceSearch(
    serviceQuery,
    timeInfo?.employee
  );

  const updateAppointment = useUpdateAppointment();

  const serviceList =
    searchService?.results?.flatMap((item) =>
      item.services.map((service) => ({
        category: item.name,
        label: service.name,
        service: service.id,
        price: service.price,
        currencyType: service.currencyType ?? 'AED',
        duration: service?.duration,
        employee: timeInfo?.employee,
        startAt: get24HourTimeFromISOString(timeInfo?.time?.startStr),
      }))
    ) || [];

  const addService = (service: {
    category: string;
    label: string;
    service: string;
    price: number;
    duration: number;
    employee: any;
    startAt: string;
  }) => {
    // Calculate the startAt for the new service
    const lastService = services[services.length - 1];
    let startAt;

    if (lastService) {
      startAt = addMinutes(lastService.startAt, lastService.duration);
    } else {
      // Use startTime directly instead of getting it again
      startAt = get24HourTimeFromISOString(startTime);
    }

    // Add the new service with the calculated startAt
    const newService = { ...service, startAt };
    setServices([...services, newService]);
  };

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];
  useEffect(() => {
    // Calculate the new startAt for each service
    let previousEnd = get24HourTimeFromISOString(startTime);

    let newServices = services.map((service) => {
      const startAt = previousEnd;
      previousEnd = addMinutes(startAt, service.duration);
      return { ...service, startAt };
    });

    // Update the services state
    setServices(newServices);
  }, [startTime]);

  useEffect(() => {
    if (services.length > 0) {
      setAppointmentEditInfo({
        ...appointmentEditInfo,
        services: services,
      });
    }
  }, [services]);

  useEffect(() => {
    if (appointmentDetails) {
      const newServices = appointmentDetails.services.map((item) => ({
        label: item.service.name!,
        service: item.service.id!,
        employee: item.employee.id!,
        price: item.price!,
        duration: item?.duration!,
        startAt: item?.startAt!,
      }));
      setServices(newServices);

      setAppointmentEditInfo({
        ...appointmentEditInfo!,
        id: appointmentEditDrawer,
        customer: {
          id: appointmentDetails?.customer?.id!,
          label: (appointmentDetails.customer?.firstName ?? '') + " " + (appointmentDetails.customer?.lastName ?? ''),
          phone: appointmentDetails?.customer?.phone.prefix + appointmentDetails?.customer?.phone.number!,
          email: appointmentDetails?.customer?.email!,
        },
      });

    }
  }, [appointmentDetails]);

  const handleSave = () => {
    setLoading(true);
    updateAppointment.mutate(
      {
        ...appointmentEditInfo,
        date: convertToDateString(date),
        customer: appointmentEditInfo?.customer?.id,
      },
      {
        onSuccess: () => {
          setLoading(false);
          setAlert({
            open: true,
            message: 'Appointment successfully updated!',
            severity: 'success',
          });
          setAppointmentEditDrawer('');
        },
        onError() {
          setLoading(false);
        }
      }
    );
    setAppointmentInfo({})
  };

  return (
    <>
      <ExistAppointmentNotifyOnEditModal
        date={convertToDateString(date)}
        customer={appointmentEditInfo?.customer?.id}
      />
      <Box
        sx={{
          borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
          borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.background.paper,
          height: 'calc(100vh - 120px)',
          overflow: 'auto',
          position: 'absolute',
          top: 110,
          right: 22,
          zIndex: 100,
          width: 390,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '0 25px 25px 0',
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: 'flex',
                p: 3,
                justifyContent: 'space-between',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CloseSvg
                  sx={{ mr: 2, width: '24px', cursor: 'pointer' }}
                  onClick={() => {
                    setAppointmentEditDrawer('');
                  }}
                />
                <H5>{t('Appointment')}</H5>
              </Box>
            </Box>
            <Divider />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  width: '187px',
                  height: '48px',
                  borderRight: '1px solid #E0E0E0',
                  px: 3,
                }}
              >
                <Typography fontSize={14} fontWeight={400} color='#808080'>
                  {t('on')}
                </Typography>
                <StyledDatePicker
                  sx={{
                    '& .MuiInputBase-root input': {
                      padding: '11px 14px',
                    },
                    '& .MuiSvgIcon-root': {
                      width: '20px',
                      height: '20px',
                    },
                  }}
                  value={date}
                  onChange={(date: any) => {
                    setDate(date);
                  }}
                  slots={{ textField: (params) => <TextField {...params} /> }}
                />
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 3,
                  width: '187px',
                }}
              >
                <Typography fontSize={14} fontWeight={400} color='#808080'>
                  {t('at')}
                </Typography>
                <TimePicker
                  sx={{
                    '& .MuiInputBase-input': {
                      padding: '0px !important',
                    },
                    '& .MuiButtonBase-root': {
                      border: 'none !important',
                      boxShadow: 'unset',
                    },
                    '& .MuiSvgIcon-root': {
                      width: '20px',
                      height: '20px',
                    },
                    '& .MuiInputBase-root': {
                      border: 'none !important',
                      flexShrink: 0,
                      width: '130px',
                    },
                  }}
                  value={startTime}
                  onChange={(newValue) => {
                    if (newValue) {
                      setStartTime(newValue);
                    }
                  }}
                />
              </Box>
            </Box>
            <Divider />

            <Box sx={{ pt: 1 }}>
              {!appointmentEditInfo?.customer?.id ? (
                !showAddCustomer ? (
                  <Autocomplete
                    disablePortal
                    value={customersList.find((item) => item.id === appointmentEditInfo?.customer?.id)}
                    id='combo-box-demo'
                    options={customersList}
                    sx={{
                      mt: 2,
                      px: { lg: 3, xs: 4 },
                      alignContent: 'center',
                      '& .MuiInputBase-input': {
                        fontWeight: '500 !important',
                        fontSize: '14px',
                      },
                      '& .MuiOutlinedInput-root': {
                        padding: 0,
                        paddingLeft: '8px',
                      },
                    }}
                    onChange={(event, newValue) => {
                      if (newValue) {
                        setAppointmentEditInfo({
                          ...appointmentEditInfo!,
                          customer: newValue,
                        });
                      }
                    }}
                    renderOption={(props, option) => (
                      <Box
                        component='li'
                        {...props}
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start !important',
                          backgroundColor: '##F7F7F9',
                        }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {option.label}
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: '500', color: '#808080' }}>
                          {option.phone}
                        </Typography>
                      </Box>
                    )}
                    renderInput={(params) => (
                      <InputText
                        {...params}
                        onChange={(e) => {
                          setCustomerFilter({
                            ...customerFilter,
                            query: e.target.value,
                          });
                        }}
                        placeholder='Search customer...'
                        sx={{
                          '& .MuiAutocomplete-endAdornment': {
                            display: 'none',
                          },
                        }}
                      />
                    )}
                    noOptionsText={
                      <Box
                        display='flex'
                        flexDirection='row'
                        onClick={() => setShowAddCustomer(true)}
                      >
                        <AddSquare style={{ cursor: 'pointer', width: '14px' }} />
                        <Typography
                          alignItems='center'
                          justifyContent='center'
                          display='flex'
                          sx={{
                            ml: 1,
                            color: (theme) => theme.palette.primary.main,
                            cursor: 'pointer',
                          }}
                        >
                          Add Customer
                        </Typography>
                      </Box>
                    }
                  />
                ) : (
                  <AddNewCustomer
                    onClose={() => {
                      setShowAddCustomer(false); // Close the Add Customer form
                    }}
                  />
                )
              ) : (
                <>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, px: 3, py: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Avatar sx={{ width: 66, height: 66, mr: 2 }} alt='customer' />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>
                            {appointmentEditInfo?.customer?.label}
                          </Typography>
                        </Box>
                        <TrashSvg
                          sx={{ width: '20px', height: '20px' }}
                          fill='#808080'
                          onClick={() =>
                            setAppointmentEditInfo({
                              ...appointmentEditInfo,
                              customer: { label: '', id: '', phone: '', email: '' },
                            })
                          }
                        />
                      </Box>
                    </Box>
                    {appointmentEditInfo?.customer?.email && (
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <MessageSvg sx={{ width: '16px', height: '16px' }} />
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {appointmentEditInfo?.customer?.email}
                        </Typography>
                      </Box>
                    )}
                    {appointmentEditInfo?.customer?.phone && (
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <CallSvg sx={{ width: '16px', height: '16px' }} />
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {appointmentEditInfo?.customer?.phone}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  <Divider />
                </>
              )}
            </Box>

            {/* <Box sx={{ pt: 1 }}>
              {!appointmentEditInfo?.customer?.id ? (
                <Autocomplete
                  disablePortal
                  value={
                    customersList.find(
                      (item) => item.id === appointmentEditInfo?.customer?.id
                    )
                  }
                  id='combo-box-demo'
                  options={customersList}
                  sx={{
                    mt: 2,
                    px: { lg: 3, xs: 4 },
                    alignContent: 'center',
                    '& .MuiInputBase-input': {
                      fontWeight: '500 !important',
                      fontSize: '14px',
                    },
                    '& .MuiOutlinedInput-root': {
                      padding: 0,
                      paddingLeft: '8px',
                    },
                  }}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setAppointmentEditInfo({
                        ...appointmentEditInfo!,
                        customer: newValue,
                      });
                    }
                  }}
                  renderOption={(props, option) => (
                    <Box
                      component='li'
                      {...props}
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start !important',
                        backgroundColor: '##F7F7F9',
                      }}
                    >
                      <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
                        {option.label}
                      </Body2>
                      <Body2
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#808080',
                        }}
                      >
                        {option.phone}
                      </Body2>
                    </Box>
                  )}
                  renderInput={(params) => (
                    <InputText
                      {...params}
                      onChange={(e) => {
                        setCustomerFilter({
                          ...customerFilter,
                          query: e.target.value,
                        });
                      }}
                      placeholder='Search customer...'
                      sx={{
                        '& .MuiAutocomplete-endAdornment': {
                          display: 'none',
                        },
                      }}
                    />
                  )}
                  noOptionsText={
                    <Box
                      display='flex'
                      // sx={{ mt: 1, pl: 3, pt: 1 }}
                      flexDirection='row'
                      onClick={() => setShowAddCustomer(true)}
                    >
                      <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
                      <Body2
                        alignItems='center'
                        justifyContent='center'
                        display='flex'
                        sx={{
                          ml: 1,
                          color: (theme: any) => theme.palette.primary.main,
                          cursor: 'pointer',
                        }}
                      >
                        Add Customer
                      </Body2>
                    </Box>
                  }
                />
              ) : (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      px: 3,
                      py: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 66,
                          height: 66,
                          mr: 2,
                        }}
                        alt='customer'
                      />
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1,
                          }}
                        >
                          <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                            {appointmentEditInfo?.customer?.label}
                          </Body2>
                        </Box>
                        <TrashSvg
                          sx={{
                            width: '20px',
                            height: '20px',
                          }}
                          fill='#808080'
                          onClick={() =>
                            setAppointmentEditInfo({
                              ...appointmentEditInfo,
                              customer: {
                                label: '',
                                id: '',
                                phone: '',
                                email: ''
                              },
                            })
                          }
                        />
                      </Box>
                    </Box>
                    {appointmentEditInfo?.customer?.email && (
                      <Box
                        sx={{ display: 'flex', gap: 2, alignItems: 'center' }}
                      >
                        <MessageSvg
                          sx={{
                            width: '16px',
                            height: '16px',
                          }}
                        />
                        <Body2
                          sx={{
                            fontSize: '14px',
                            fontWeight: '500',
                          }}
                        >
                          {appointmentEditInfo?.customer?.email}
                        </Body2>
                      </Box>
                    )}
                    {appointmentEditInfo?.customer?.phone && (
                      <Box
                        sx={{ display: 'flex', gap: 2, alignItems: 'center' }}
                      >
                        <CallSvg
                          sx={{
                            width: '16px',
                            height: '16px',
                          }}
                        />
                        <Body2
                          sx={{
                            fontSize: '14px',
                            fontWeight: '500',
                          }}
                        >
                          {appointmentEditInfo?.customer?.phone}
                        </Body2>
                      </Box>
                    )}
                  </Box>
                  <Divider />
                </>
              )}
            </Box> */}

            {/* Conditionally render AddCustomerForm if showAddCustomer is true */}
            {showAddCustomer && (
              <AddNewCustomer
                onClose={() => {
                  // setAppointmentEditInfo({
                  //   ...appointmentEditInfo,
                  //   customer: newCustomer,
                  // });
                  setShowAddCustomer(false);  // Close the add customer form
                }}
              />
            )}

            <Box>
              {services.map((service, index) => {
                return (
                  <ServiceEditComponent
                    key={index}
                    service={service}
                    index={index}
                    services={services}
                    setServices={setServices}
                  />
                );
              })}
              {showAutocomplete ? (
                <Autocomplete
                  PaperComponent={({ children }) => (
                    <Paper
                      sx={{
                        backgroundColor: '#F7F7F9',
                        border: '1px solid #E0E0E0',
                      }}
                    >
                      {children}
                    </Paper>
                  )}
                  disablePortal
                  id='combo-box-demo'
                  options={serviceList.sort(
                    (a, b) => -b.category.localeCompare(a.category)
                  )}
                  groupBy={(option) => option.category}
                  getOptionLabel={(option) => option.label}
                  renderOption={(props, option) => (
                    <li {...props}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                        }}
                      >
                        <Typography
                          sx={{ fontSize: '14px', fontWeight: '600' }}
                        >
                          {option.label}
                        </Typography>
                        <Typography
                          sx={{ fontSize: '12px', fontWeight: '600' }}
                        >
                          {option.currencyType}{option.price}
                        </Typography>
                      </Box>
                    </li>
                  )}
                  renderGroup={(params) => (
                    <li
                      key={params.key}
                      style={{
                        backgroundColor: '#F7F7F9',
                      }}
                    >
                      <ul
                        style={{
                          padding: 0,
                          paddingLeft: '16px',
                          backgroundColor: '#F7F7F9',
                        }}
                      >
                        <Box>
                          <ListSubheader
                            sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                          >
                            {params.group}
                          </ListSubheader>
                        </Box>
                        {params.children}
                      </ul>
                    </li>
                  )}
                  sx={{
                    mt: 2,
                    px: { lg: 3, xs: 4 },
                    alignContent: 'center',
                    '& .MuiInputBase-input': {
                      fontWeight: '500 !important',
                      fontSize: '14px',
                    },

                    '& .MuiOutlinedInput-root': {
                      padding: 0,
                      paddingLeft: '8px',
                    },
                    '& .MuiTypography-root': {
                      fontSize: '14px',
                      fontWeight: 600,
                    },
                  }}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setShowAutocomplete(false);
                      addService(newValue);
                    }
                  }}
                  renderInput={(params) => (
                    <InputText
                      {...params}
                      value={serviceQuery}
                      onChange={(e) => setServiceQuery(e.target.value)}
                      placeholder={t('Search service')}
                      sx={{
                        '& .MuiAutocomplete-endAdornment': {
                          display: 'none',
                        },
                      }}
                    />
                  )}
                />
              ) : (
                <Box
                  display='flex'
                  sx={{ mt: 1, pl: 3, pt: 1 }}
                  flexDirection='row'
                  onClick={() => setShowAutocomplete(true)}
                >
                  <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
                  <Body2
                    alignItems='center'
                    justifyContent='center'
                    display='flex'
                    sx={{
                      ml: 1,
                      color: (theme: any) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                  >
                    {t('Add Service')}
                  </Body2>
                </Box>
              )}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column', p: 3 }}>
            <Typography
              sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
            >
              {t('Booking Details')}
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <ClockSvg sx={{ width: '16px', height: '16px' }} />
              <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                {t('Booked on')} {formatDate(appointmentDetails?.createdAt!)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <PersonSvg sx={{ width: '16px', height: '16px' }} />
              <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                {t('Booked by')} -
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
            py: 4,
            width: '100%',
            backgroundColor: 'white',
            position: 'sticky',
            bottom: 0,
          }}
        >
          <Button
            onClick={() => {
              setAppointmentEditDrawer('');
              setAppointmentInfoDrawer(appointmentEditDrawer);
            }}
            variant='outlined'
          >
            {t('Cancel')}
          </Button>
          <Button loading={loading} sx={{ px: 4 }} variant='contained' onClick={handleSave}>
            {t('Save')}
          </Button>
        </Box>
      </Box>
    </>
  );
};
const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    border: 0,
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-root input': {
    padding: '0 !important',
    width: '94px',
    flexShrink: 0,
  },
  '& .MuiButtonBase-root': {
    padding: '3px',
    border: 0,
    boxShadow: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
});

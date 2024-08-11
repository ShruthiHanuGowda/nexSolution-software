import { Avatar, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import {
  useAppointmentStatusUpdate,
  useGetAppointmentDetails,
} from 'apis/Appointment/AppointmentApi';
import {
  calculateDuration,
  convertTo12HourFormat,
  formatDate,
} from 'helpers/date';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Body2, Box, Divider, H5 } from '@flyksoft/design/components';
import {
  ClockSvg,
  CloseSvg,
  EditSvg,
  MessageSvg,
  MoreDotsSvg,
} from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { PersonSvg } from '@flyksoft/icons/svg/common/PersonSvg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { appointmentEditDrawerAtom } from './AppointmentEditDrawer';
import { CancelAppointmentModal } from './CancelAppointmentModal';
import { CustomerDetailDrawerAtom } from './CustomerDetailDrawer';
import { finalCheckoutAtom } from './FinalCheckoutDrawer';
import { NotifAppointmentModal } from './NotifAppointmentModal';
import { RepeatingAppointmentModal } from './RepeatingAppointmentModal';
import { checkoutDrawerAtom } from './WaitListDrawer/CheckoutDrawer';

export const appointmentInfoDrawerAtom = atom('');
export const AppointmentInfoDrawer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openRepeatingModal, setOpenRepeatingModal] = useState(false);
  const [openNotifModal, setOpenNotifModal] = useState(false);
  const setFinalCheckout = useSetAtom(finalCheckoutAtom);

  const setCheckoutDrawer = useSetAtom(checkoutDrawerAtom);
  const setCustomerDetailDrawerAtom = useSetAtom(CustomerDetailDrawerAtom);
  const [appointmentInfoDrawer, setAppointmentInfoDrawer] = useAtom(
    appointmentInfoDrawerAtom
  );
  const setAppointmentEditDrawer = useSetAtom(appointmentEditDrawerAtom);
  const { data: appointmentDetails, isLoading } = useGetAppointmentDetails(
    appointmentInfoDrawer
  );
  const updateAppointmentStatus = useAppointmentStatusUpdate(
    appointmentInfoDrawer
  );
  // const { reopenInvoice } = useUpdateInvoiceOpen();
  const [anchorEl, setAnchorEl] = useState(null);
  const [checkInAnchorEl, setCheckInAnchorEl] = useState(null);
  const setAlert = useSetAtom(alertAtom);

  const handleStatus = (status: string) => {
    updateAppointmentStatus.mutate(status, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Appointment status Updated!',
          severity: 'success',
        });
      },
    });
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCheckInClick = (event) => {
    if (appointmentDetails?.status === 'inService') {
      setCheckoutDrawer(appointmentInfoDrawer);
      setAppointmentInfoDrawer('');
    } else if (appointmentDetails?.status === 'completed') {
      setFinalCheckout(appointmentDetails?.invoice);
      setAppointmentInfoDrawer('');
    } else {
      setCheckInAnchorEl(event.currentTarget);
    }
  };

  const handleCheckInClose = () => {
    setCheckInAnchorEl(null);
  };
  if (isLoading) return <Loading />;
  return (
    <>
      <NotifAppointmentModal
        appointmentInfo={appointmentInfoDrawer}
        open={openNotifModal}
        onClose={() => setOpenNotifModal(false)}
      />
      <RepeatingAppointmentModal
        appointmentInfo={appointmentInfoDrawer}
        open={openRepeatingModal}
        onClose={() => setOpenRepeatingModal(false)}
      />
      <CancelAppointmentModal
        open={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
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
                    setAppointmentInfoDrawer('');
                  }}
                />
                <H5>{t('Appointment')}</H5>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  sx={{
                    '&.MuiButtonBase-root': {
                      border: 'unset',
                      boxShadow: 'unset',
                    },
                  }}
                  onClick={handleClick}
                >
                  <MoreDotsSvg />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  keepMounted
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  {/* {appointmentDetails?.status === 'completed' && (
                    <MenuItem
                      onClick={() => {
                        setCheckoutDrawer(appointmentInfoDrawer);
                        setAppointmentInfoDrawer('');
                      }}
                    >
                      {t('Reopen')}
                    </MenuItem>
                  )} */}
                  <MenuItem onClick={() => setOpenDeleteModal(true)}>
                    {t('Cancel / Void')}
                  </MenuItem>
                  <MenuItem onClick={() => setOpenRepeatingModal(true)}>
                    {t('Make Repeating')}
                  </MenuItem>
                  <MenuItem onClick={() => setOpenNotifModal(true)}>
                    {t('Resend Notifications')}
                  </MenuItem>
                  {appointmentDetails?.status !== 'completed' && (
                    <>
                      <MenuItem onClick={() => handleStatus('confirmed')}>
                        <Box
                          sx={{
                            mr: 1,
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            backgroundColor: '#E0DDEE',
                            border: '1px solid #5546A0',
                          }}
                        />
                        {t('Confirmed')}
                      </MenuItem>
                      <MenuItem onClick={() => handleStatus('inService')}>
                        <Box
                          sx={{
                            mr: 1,
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            backgroundColor: '#FCDFE9',
                            border: '1px solid #EB5F8C',
                          }}
                        />
                        {t('In Service')}
                      </MenuItem>
                    </>
                  )}
                </Menu>
                {appointmentDetails?.status !== 'completed' && (
                  <EditSvg
                    onClick={() => {
                      setAppointmentEditDrawer(appointmentDetails?.id!);
                      setAppointmentInfoDrawer('');
                    }}
                  />
                )}
              </Box>
            </Box>
            <Divider />
            {appointmentDetails?.status && (
              <Box sx={{ py: 2, px: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor:
                          appointmentDetails?.status === 'confirmed'
                            ? '#E0DDEE'
                            : appointmentDetails?.status === 'completed'
                              ? '#D0E3DE'
                              : '#FCE1EB',
                        border:
                          appointmentDetails?.status === 'confirmed'
                            ? '1px solid #5546A0'
                            : appointmentDetails?.status === 'completed'
                              ? '1px solid #00674B'
                              : '1px solid #EB5F8C',
                      }}
                    />
                    <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
                      {t(
                        appointmentDetails?.status?.charAt(0)?.toUpperCase() +
                        appointmentDetails?.status?.slice(1)
                      )}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      borderRadius: '14px',
                      width: '88px',
                      height: '30px',
                      border: '1px solid #808080',
                      color: '#808080',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      fontSize: '14px',
                      cursor: 'pointer',
                    }}
                    onClick={handleCheckInClick}
                  >
                    <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                      {appointmentDetails?.status === 'inService'
                        ? t('CheckOut')
                        : appointmentDetails?.status === 'completed'
                          ? t('View Sale')
                          : t('Check-In')}
                    </Typography>
                  </Box>
                  <Menu
                    anchorEl={checkInAnchorEl}
                    keepMounted
                    open={Boolean(checkInAnchorEl)}
                    onClose={handleCheckInClose}
                    sx={{
                      '& .MuiPaper-root': {
                        backgroundColor: '#F7F7F9',
                        border: '1px solid #E0E0E0',
                      },
                      '& .MuiButtonBase-root': {
                        fontSize: '13px',
                      },
                    }}
                  >
                    <MenuItem
                      onClick={() => {
                        handleStatus('inService');
                        handleCheckInClose();
                      }}
                    >
                      {t('In Service')}
                    </MenuItem>
                  </Menu>
                </Box>
              </Box>
            )}
            <Divider />

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                p: 3,
                cursor: 'pointer',
              }}
              onClick={() => {
                setAppointmentInfoDrawer('');
                setCustomerDetailDrawerAtom(appointmentDetails?.customer?.id!);
                navigate(
                  `/en/appointment/customer/details/${appointmentDetails?.customer?.id}`
                );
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
                      {!appointmentDetails?.customer
                        ? t('Walk in')
                        : `${appointmentDetails?.customer?.firstName} ${appointmentDetails?.customer?.lastName}`}
                    </Body2>
                  </Box>
                </Box>
              </Box>
              {appointmentDetails?.customer?.email && (
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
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
                    {appointmentDetails?.customer?.email}
                  </Body2>
                </Box>
              )}
              {appointmentDetails?.customer?.phone?.number && (
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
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
                    {appointmentDetails?.customer?.phone?.prefix}-
                    {appointmentDetails?.customer?.phone?.number}
                  </Body2>
                </Box>
              )}
            </Box>

            <Divider />
            {appointmentDetails?.services?.map((item) => (
              <>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    p: 3,
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                      {item?.service?.name}
                    </Typography>
                    <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                      AED {item?.price}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '12px', color: '#808080' }}>
                      {t('with')}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#101010',
                      }}
                    >
                      {item.employee?.firstName} {item.employee?.lastName}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '12px', color: '#808080' }}>
                        {t('at')}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '14px',
                          fontWeight: '500',
                          color: '#101010',
                        }}
                      >
                        {convertTo12HourFormat(item.startAt)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '12px', color: '#808080' }}>
                        {t('for')}
                      </Typography>
                      <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                        {calculateDuration(item?.startAt, item?.endAt)}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Divider />
              </>
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column', p: 3 }}>
            {appointmentDetails?.note && (
              <Box
                sx={{
                  border: '1px solid #E0E0E0',
                  backgroundColor: '#F7F7F9',
                  borderRadius: '10px',
                }}
              >
                <Typography
                  sx={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#000000',
                    p: 2,
                  }}
                >
                  {appointmentDetails?.note}
                </Typography>
              </Box>
            )}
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
                {t('Booked by')} {appointmentDetails?.addedBy?.firstName}
                {appointmentDetails?.addedBy?.lastName}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider />
      </Box>
    </>
  );
};

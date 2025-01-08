import { Button, ButtonBase, Hidden } from '@mui/material';
import { useGetCustomerSummary } from 'apis/Customer/customerApi';
import { stringifyPhoneNumber } from 'helpers/phone';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';

import { Avatar, Body1, Body2, Box, H5 } from '@flyksoft/design';
import { EditSvg, RefreshSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { ROUTES } from '@flyksoft/routes/router';

import AddBalanceModal from './AddBalanceModal';
import { showNumber } from 'helpers/methods';

export const CustomerDetailsProfile = () => {
  const [customerDetailsHeight, setCustomerDetailsHeight] = useState<
    string | number
  >(300);
  const { id } = useParams();
  const { data: customerSummary, isLoading } = useGetCustomerSummary(id!);
  // const customerSinceDate = new Date(customerSummary?.customerSince);
  // const lastVisitDate = new Date(customerSummary?.lastVisit);
  const customerSince = customerSummary?.customerSince;
  const lastVisit = customerSummary?.lastVisit;
  const [showBalance, setShowBalance] = useState(false);
  const { t } = useTranslation();
  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <AddBalanceModal
        open={showBalance}
        onClose={() => setShowBalance(false)}
        customerId={id!}
      />
      <Box
        sx={{
          py: { lg: 3, xs: 2 },
          height: { xs: customerDetailsHeight, lg: 'auto' },
          overflow: 'hidden',
          pr: { lg: 3, xs: 0 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Avatar
              sx={{
                width: {
                  lg: '136px',
                  xs: '84px',
                },
                height: {
                  lg: '136px',
                  xs: '84px',
                },
              }}
              alt='Remy Sharp'
              src={customerSummary?.image}
            />
            {/* <ButtonBase
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey[300]}`,
                backgroundColor: (theme) => theme.palette.grey[100],
                boxShadow: (theme) => theme.shadows[19],
                borderRadius: '50%',
                p: 0.8,
                position: 'absolute',
                bottom: 4,
                right: -4,
              }}
            >
              <EditSvg />
            </ButtonBase> */}
          </Box>

          <Link
            to={`${ROUTES.CUSTOMER_DETAILS_HISTORY.main.href}/${customerSummary?.id}`}
          >
            <Button
              sx={{
                px: 1,
                fontWeight: 700,
                color: (theme) => theme.palette.secondary.main,
              }}
              color='error'
              variant='text'
              startIcon={<RefreshSvg />}
            >
              {t('History')}
            </Button>
          </Link>
        </Box>

        <H5
          sx={{
            fontSize: { lg: '1.15rem', xs: '1' },
            fontWeight: '500',
            pt: { lg: 3, xs: 1 },
            pb: { lg: 4, xs: 3 },
          }}
        >
          {customerSummary?.name}
        </H5>

        <Box sx={{ display: 'grid', gap: { lg: 2.5, xs: 2 } }}>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Phone Number')}
            </Body2>
            {customerSummary?.phone && (
              <Body1
                sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
              >
                {stringifyPhoneNumber(customerSummary?.phone)}
              </Body1>
            )}
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {'Address'}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {customerSummary?.address}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Birthday')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {customerSummary?.birthday}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Customer Since')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {customerSince}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Last Visit')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {lastVisit}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Sales')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {customerSummary?.sales}
            </Body1>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
              <Body2
                sx={{
                  fontSize: { lg: '14px', xs: '12px' },
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                {t('Balance')}
              </Body2>
              <Body1
                sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
              >
                {/* {customerSummary?.balance} */}
                {(Math.floor((Number(customerSummary?.balance)) * 100) / 100).toFixed(2)}
              </Body1>
            </Box>
            <ButtonBase onClick={() => setShowBalance(true)}>
              <EditSvg />
            </ButtonBase>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('cancellation')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {customerSummary?.cancellations}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              {t('Point')}
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '14px', xs: '14px' }, fontWeight: 500 }}
            >
              {showNumber(Number(customerSummary?.points))}
            </Body1>
          </Box>
        </Box>
      </Box>
      <Hidden lgUp>
        <ButtonBase
          sx={{
            color: (theme) => theme.palette.primary.main,
            borderBottom: (theme) => `1px solid ${theme.palette.primary.main}`,
            fontSize: '12px',
            fontWeight: '700',
          }}
          onClick={() =>
            setCustomerDetailsHeight((prev) => {
              if (prev === 300) return 'auto';
              return 300;
            })
          }
        >
          {customerDetailsHeight === 300
            ? t('More Details')
            : t('Less Details')}
        </ButtonBase>
      </Hidden>
    </>
  );
};

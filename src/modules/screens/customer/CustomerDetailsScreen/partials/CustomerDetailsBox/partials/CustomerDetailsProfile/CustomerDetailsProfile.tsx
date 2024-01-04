import { FunctionComponent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, ButtonBase, Hidden } from '@mui/material';

import { Avatar, Body1, Body2, Box, H5 } from '@flyksoft/design';
import { EditSvg, RefreshSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { CustomerDetailsProfileProps } from './CustomerDetailsProfile.type';

export const CustomerDetailsProfile: FunctionComponent<
  CustomerDetailsProfileProps
> = (props) => {
  const [customerDetailsHeight, setCustomerDetailsHeight] = useState<
    string | number
  >(300);
  return (
    <>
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
              src={props.src}
            />
            <ButtonBase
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
            </ButtonBase>
          </Box>

          <Link to={ROUTES.CUSTOMER_DETAILS_HISTORY.main.href}>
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
              History
            </Button>
          </Link>
        </Box>

        <H5
          sx={{ fontWeight: '700', pt: { lg: 3, xs: 1 }, pb: { lg: 5, xs: 3 } }}
        >
          Martin Peter
        </H5>

        <Box sx={{ display: 'grid', gap: { lg: 4, xs: 2 } }}>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Phone Number
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.phoneNumber}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Address
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.address}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Birthday
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.birthday}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Customer Since
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.customerSince}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Last Visit
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.lastVisit}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Sales
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.sales}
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
                Balance
              </Body2>
              <Body1
                sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
              >
                {props.balance}
              </Body1>
            </Box>
            <ButtonBase>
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
              Cancelation
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.cancelation}
            </Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 1, xs: 0.5 } }}>
            <Body2
              sx={{
                fontSize: { lg: '14px', xs: '12px' },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Point
            </Body2>
            <Body1
              sx={{ fontSize: { lg: '16px', xs: '14px' }, fontWeight: 600 }}
            >
              {props.point}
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
          {customerDetailsHeight === 300 ? 'More Details' : 'Less Details'}
        </ButtonBase>
      </Hidden>
    </>
  );
};

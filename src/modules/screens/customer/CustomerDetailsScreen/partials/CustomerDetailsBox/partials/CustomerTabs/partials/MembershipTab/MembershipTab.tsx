import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Badge,
  Body1,
  Body2,
  Box,
  ButtonBase,
  Subtitle3,
} from '@flyksoft/design/components';
import { OutlineAddSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { AddMembershipDrawer } from './partials';

export const MembershipTab = () => {
  const [openAddmembershipDrawer, setOpenAddmembershipDrawer] =
    useState<boolean>(false);
  return (
    <>
      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Body1
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
            pb: 1,
          }}
        >
          Bronze Membership
        </Body1>
        <Box
          sx={{
            display: 'flex',
            pb: 4,
            gap: 1,
            alignItems: 'center',
          }}
        >
          <Badge
            sx={{
              pl: 1,
              mr: 0.5,
              '& .MuiBadge-badge': {
                width: '10px',
                height: '10px',
                borderRadius: '50%',
              },
            }}
            color='success'
            overlap='circular'
            badgeContent=' '
            variant='dot'
          ></Badge>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 12, xs: 10 },
            }}
          >
            Active
          </Subtitle3>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            |
          </Subtitle3>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            Next Billing on: May 10
          </Subtitle3>
        </Box>
        <Body2 sx={{ fontWeight: 600, pb: 2 }}>Services remaining</Body2>
        <Box
          sx={{
            border: (theme) => `1px solid ${theme.palette.grey[400]}`,
          }}
        >
          <Box
            sx={{
              px: 4,
              pt: 2,
              pb: 1.5,
              display: 'flex',
              justifyContent: 'space-between',
              backgroundColor: (theme) => theme.palette.grey[300],
              borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
              borderRadius: `0 0 10px 10px`,
            }}
          >
            <Subtitle3
              sx={{
                fontWeight: 600,
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              CATEGORY SERVICE
            </Subtitle3>
            <Subtitle3
              sx={{
                fontWeight: 600,
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              # REMAINING
            </Subtitle3>
          </Box>
          <Box sx={{ px: 4, py: 3, display: 'grid', gap: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Body1 sx={{ fontWeight: 600 }}>Skin Care </Body1>
              <Body1 sx={{ fontWeight: 600 }}>3</Body1>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Body1 sx={{ fontWeight: 600 }}>Nails </Body1>
              <Body1 sx={{ fontWeight: 600 }}>6</Body1>
            </Box>
          </Box>
        </Box>
        <Link to={ROUTES.CUSTOMER_DETAILS_ALL_MEMBERSHIP.main.href}>
          <ButtonBase sx={{ justifyContent: 'start', pt: 3, pb: 2.5 }}>
            <Body2
              sx={{
                color: (theme) => theme.palette.primary.main,
                borderBottom: (theme) =>
                  `1px solid ${theme.palette.primary.main}`,
                fontWeight: 600,
              }}
            >
              See All Membership Details
            </Body2>
          </ButtonBase>
        </Link>
      </Box>

      <ButtonBase
        onClick={() => setOpenAddmembershipDrawer(true)}
        sx={{ py: 4 }}
      >
        <OutlineAddSvg />
        <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
          Add Membership
        </Body1>
      </ButtonBase>
      <AddMembershipDrawer
        open={openAddmembershipDrawer}
        onClose={() => setOpenAddmembershipDrawer(false)}
      />
    </>
  );
};

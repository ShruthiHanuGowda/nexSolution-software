import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetMemberships } from 'apis/Customer/customerApi';
import { atom } from 'jotai';

import {
  Badge,
  Body1,
  Body2,
  Box,
  ButtonBase,
  Subtitle3,
} from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import CancelModal from '@flyksoft/modules/screens/customer/CustomerDetailsScreen/partials/CustomerDetailsBox/partials/CustomerTabs/partials/MembershipTab/CancelModal';

import { AddMembershipDrawer } from './partials';

export const cancelModalAtom = atom<boolean>(false);
export const MembershipTab = () => {
  const [openAddmembershipDrawer, setOpenAddmembershipDrawer] =
    useState<boolean>(false);
  const [currentMembership, setCurrentMemberships] = useState('');
  const [cancelModal, setCancelModal] = useState(false);
  const { id } = useParams();
  const { data: memberships, isLoading } = useGetMemberships(id, BRANCH_ID);

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      {memberships?.results?.length === 0 ? (
        <Body1
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontSize: '20px',
            fontWeight: 500,
            py: 3,
          }}
        >
          This customer doesn’t have any active memberships.
        </Body1>
      ) : (
        memberships?.results?.map((item) => (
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
              {item?.membership}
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
                color={item?.status === 'active' ? 'success' : 'error'}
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
                {item?.status}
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
                Next Billing on: {item?.expiresOn}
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
                  borderBottom: (theme) =>
                    `1px solid ${theme.palette.grey[400]}`,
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
            <ButtonBase
              sx={{ justifyContent: 'start', pt: 3, pb: 2.5 }}
              onClick={() => {
                setCurrentMemberships(item?.id);
                setOpenAddmembershipDrawer(true);
              }}
            >
              <Body2
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  borderBottom: (theme) =>
                    `1px solid ${theme.palette.primary.main}`,
                  fontWeight: 600,
                }}
              >
                See Membership Details
              </Body2>
            </ButtonBase>
          </Box>
        ))
      )}

      <AddMembershipDrawer
        open={openAddmembershipDrawer}
        onClose={() => setOpenAddmembershipDrawer(false)}
        membershipId={currentMembership}
        onCancelClick={() => setCancelModal(true)}
      />
      <CancelModal
        open={cancelModal}
        onClose={() => setCancelModal(false)}
        onSubmit={() => {
          setCancelModal(false);
        }}
        currentMembership={currentMembership}
        customerId={id}
      />
    </>
  );
};

import { useGetMemberships } from 'apis/Customer/customerApi';
import { atom } from 'jotai';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import {
  Badge,
  Body1,
  Body2,
  Box,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design/components';
import CancelModal from '@flyksoft/modules/screens/customer/CustomerDetailsScreen/partials/CustomerDetailsBox/partials/CustomerTabs/partials/MembershipTab/CancelModal';

import { Skeleton } from '@mui/material';
import { AddMembershipDrawer } from './partials';

export const cancelModalAtom = atom<boolean>(false);
export const MembershipTab = () => {
  const [openAddmembershipDrawer, setOpenAddmembershipDrawer] =
    useState<boolean>(false);
  const [currentMembership, setCurrentMemberships] = useState('');
  const [cancelModal, setCancelModal] = useState(false);
  const { id } = useParams();
  const { data: memberships, isLoading } = useGetMemberships(id!);

  if (isLoading) {
    return (
      <>
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
      </>
    );
  }
  return (
    <>
      {memberships?.results?.length === 0 ? (
        <Body1
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontSize: '18px',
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
              <Body1
                sx={{
                  fontWeight: 500,
                  color: (theme) => theme.palette.text.secondary,
                  fontSize: { lg: 12, xs: 10 },
                }}
              >
                {item?.status} | Next Billing on: {item?.expiresOn}
              </Body1>
            </Box>
            <Body2 sx={{ fontWeight: 600, pb: 2 }}>Services remaining</Body2>
            <TableContainer
              component={Paper}
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey[400]}`,
                mt: 3,
              }}
            >
              <Table>
                <TableHead
                  sx={{
                    backgroundColor: 'lightgray',
                    height: '40px',
                    borderRadius: 5,
                    '.MuiTableCell-head ': {
                      py: '8px',
                    },
                  }}
                >
                  <TableRow>
                    <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      SERVICE GROUP
                    </TableCell>
                    {/* <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      PRICE
                    </TableCell> */}
                    <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      QUANTITY
                    </TableCell>
                    <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      INITIAL QUANTITY
                    </TableCell>
                    <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      USED QUANTITY
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {item?.items?.map((service, index) => (
                    <TableRow key={index}>
                      <TableCell style={{ borderBottom: 'none' }}>
                        {service?.name?.map((name, i) => (
                          <Body1 sx={{ pr: 1, fontWeight: 600 }} key={i}>
                            {name}
                          </Body1>
                        ))}
                      </TableCell>
                      {/* <TableCell style={{ borderBottom: 'none' }}>
                        {service?.price}
                      </TableCell> */}
                      <TableCell style={{ borderBottom: 'none' }}>
                        {service?.quantity}
                      </TableCell>
                      <TableCell style={{ borderBottom: 'none' }}>
                        {service?.initialQuantity}
                      </TableCell>
                      <TableCell style={{ borderBottom: 'none' }}>
                        {service?.usedQuantity}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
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
        customerId={id!}
      />
    </>
  );
};

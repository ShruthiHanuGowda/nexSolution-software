import { useTheme } from '@mui/system';
import { useGetOnlineBooking } from 'apis/OnlineBooking/onlineBookingApi';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CLIENT_BASE_URL, IS_PRODUCTION, PRODUCTION_BASE_URL } from '@flyksoft/helpers/constants';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { Skeleton } from '@mui/material';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

export interface IOnlineBooking {
  enableOnlineBooking: boolean;
  description: string;
  requireHomeAddress: boolean;
  requireACreditCard: boolean;
  requirePaymentAtBooking: boolean;
  directLink: string;
}

const ServiceOnlineBooking = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoading, data: onlineBooking } = useGetOnlineBooking(id!);
  const [newOnlineBooking, setNewOnlineBooking] =
    useState<IOnlineBooking | null>(null);
  const { t } = useTranslation();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { branches } = useGetBranches();
  const directLinkSlug = branches?.find(
    (branch) => branch?.id === branchId
  )?.directLinkSlug;

  useEffect(() => {
    if (onlineBooking) {
      setNewOnlineBooking({
        enableOnlineBooking: onlineBooking.enableOnlineBooking,
        description: onlineBooking.description,
        requireHomeAddress: onlineBooking.requireHomeAddress,
        requireACreditCard: onlineBooking.requireACreditCard,
        requirePaymentAtBooking: onlineBooking.requirePaymentAtBooking,
        directLink: onlineBooking.directLink,
      });
    }
  }, [onlineBooking]);

  return (
    <Grid
      container
      p={2}
      lg={9}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Online Booking')}
        </Body2>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[500]} !important`,
            color: 'black !important',
            p: 1,
            py: 1,
            pl: 2,
            pr: 2,
            fontSize: '16px !important',
          }}
          variant='outlined'
          size='small'
          startIcon={<EditSvg />}
          onClick={() => navigate('edit')}
        >
          {t('Edit')}
        </Button>
      </Grid>
      <Grid item mt={2.5}>
        <Body1
          sx={{
            color: '#808080',
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          {t('Available in online booking')}
        </Body1>
        {isLoading && (
          <>
            <Skeleton
              variant='rectangular'
              width={'50%'}
              height={10}
              sx={{ mt: 1 }}
            />
          </>
        )}
        {!isLoading && (
          <Body2 fontSize={15} fontWeight={500}>
            {newOnlineBooking?.enableOnlineBooking ? 'Yes' : 'No'}
          </Body2>
        )}
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: '#808080',
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          {t('Direct Link')}
        </Body1>
        {isLoading && (
          <>
            <Skeleton
              variant='rectangular'
              width={'50%'}
              height={10}
              sx={{ mt: 1 }}
            />
          </>
        )}
        {!isLoading && (
          <Body2 fontSize={15} fontWeight={500}>
            <a href={IS_PRODUCTION ? `${PRODUCTION_BASE_URL}/salons/${directLinkSlug}?booking=true` : `${CLIENT_BASE_URL}/salons/${directLinkSlug}?booking=true`} target="_blank" rel="noopener noreferrer">
              {IS_PRODUCTION ? `${PRODUCTION_BASE_URL}/salons/${directLinkSlug}?booking=true` : `${CLIENT_BASE_URL}/salons/${directLinkSlug}?booking=true`}
            </a>
          </Body2>
        )}
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: '#808080',
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          {t('Require home address')}
        </Body1>
        {isLoading && (
          <>
            <Skeleton
              variant='rectangular'
              width={'50%'}
              height={10}
              sx={{ mt: 1 }}
            />
          </>
        )}
        {!isLoading && (
          <Body2 fontSize={15} fontWeight={500}>
            {newOnlineBooking?.requireHomeAddress ? 'Yes' : 'No'}
          </Body2>
        )}
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: '#808080',
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          {t('Require a credit card')}
        </Body1>
        {isLoading && (
          <>
            <Skeleton
              variant='rectangular'
              width={'50%'}
              height={10}
              sx={{ mt: 1 }}
            />
          </>
        )}
        {!isLoading && (
          <Body2 fontSize={15} fontWeight={500}>
            {newOnlineBooking?.requireACreditCard ? 'Yes' : 'No'}
          </Body2>
        )}
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: '#808080',
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          {t('Require payment at the time of booking')}
        </Body1>
        {isLoading && (
          <>
            <Skeleton
              variant='rectangular'
              width={'50%'}
              height={10}
              sx={{ mt: 1 }}
            />
          </>
        )}
        {!isLoading && (
          <Body2 fontSize={15} fontWeight={500}>
            {newOnlineBooking?.requirePaymentAtBooking ? 'Yes' : 'No'}
          </Body2>
        )}
      </Grid>
    </Grid>
  );
};
export default ServiceOnlineBooking;

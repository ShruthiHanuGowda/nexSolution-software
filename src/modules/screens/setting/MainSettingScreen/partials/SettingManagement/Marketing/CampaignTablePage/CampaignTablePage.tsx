import { useState } from 'react';
import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetCampaigns } from 'apis/settings/Marketing/Marketing';

import { Grid } from '@flyksoft/design/components';

import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

import { CampaignTable } from './CampaignTable/CampaignTable';

export const MarketingCampaignTablePage = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  console.log('query: ', query);
  const theme = useTheme();
  const { data, isLoading } = useGetCampaigns(page, query);
  console.log('data: ', data);
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <MarketingSidebar />
          </Grid>
        )}
        {isLoading ? (
          <Skeleton width={100} />
        ) : (
          <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12}>
            <CampaignTable
              rows={data?.results}
              query={query}
              handleSetQuery={(query: string) => setQuery(query)}
              page={page}
              lastPage={data?.lastPage}
              handlePageChange={(page: number) => setPage(page)}
            />
          </Grid>
        )}
      </Grid>
    </>
  );
};

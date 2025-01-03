import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetCampaigns } from 'apis/settings/Marketing/Marketing';

import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ROUTES } from '@flyksoft/routes/router';

import { CampaignTable } from '../CampaignTablePage/CampaignTable/CampaignTable';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

const EmailAndTextMarketingHome = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const { data, isLoading } = useGetCampaigns(page, query);

  return (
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
      <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
        {isLoading ? (
          <Skeleton />
        ) : (
          <>
            {data?.results?.length ? (
              <CampaignTable
                rows={data?.results}
                query={query}
                handleSetQuery={(query: string) => setQuery(query)}
                page={page}
                lastPage={data?.lastPage}
                handlePageChange={(page: number) => setPage(page)}
              />
            ) : (
              <Grid
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  height: '40rem',
                }}
                container
              >
                <Body2 mb={4} fontSize={24} fontWeight={600}>
                  Email & Text Marketing
                </Body2>
                <Body2
                  mb={4}
                  sx={{
                    color: '#808080',
                  }}
                  fontSize={16}
                  fontWeight={600}
                >
                  Send personalized email campaigns to targeted lists of
                  customers.
                </Body2>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 2,
                    fontSize: '14px !important',
                    color: '#808080',
                  }}
                  variant='contained'
                  size='small'
                  onClick={() =>
                    navigate(
                      ROUTES.SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN
                        .main.href
                    )
                  }
                >
                  New Campaign
                </Button>
              </Grid>
            )}
          </>
        )}
      </Grid>
    </Grid>
  );
};
export default EmailAndTextMarketingHome;

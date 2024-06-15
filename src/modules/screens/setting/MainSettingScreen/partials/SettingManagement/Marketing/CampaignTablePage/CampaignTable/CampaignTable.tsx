import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination, useMediaQuery, useTheme } from '@mui/material';

import { Box } from '@flyksoft/design';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

import { CampaignDrawerAndFilter } from './CampaignDrawerAndFilter';
import { CampaignInfoDrawer } from './CampaignInfoDrawer';
import { TableOverview } from './TableOverview';
export const CampaignTable = ({
  rows,
  query,
  handleSetQuery,
  page,
  lastPage,
  handlePageChange,
}) => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [campaignInfoOpen, setCampaignInfoOpen] = useState<boolean>(false);
  const [type, setType] = useState<string>('email');
  const [campaignId, setCampaignId] = useState('');
  const navigate = useNavigate();
  const handleCampaignNavigationBasedOnStatus = (
    id: string,
    status: string
  ) => {
    if (status === 'draft') {
      navigate(
        `${ROUTES.SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN.main.href}/${id}`
      );
    } else {
      setCampaignInfoOpen(true);
      setCampaignId(id);
    }
  };
  return (
    <>
      <Box>
        <CampaignDrawerAndFilter
          handleSetQuery={handleSetQuery}
          query={query}
        />
        <Box sx={{ flex: 1 }}>
          <TableOverview
            onClickDetail={(id: string, status: string) =>
              handleCampaignNavigationBasedOnStatus(id, status)
            }
            rows={rows}
          />
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4,
            ml: 2,
            '& button': {
              fontWeight: 600,
            },
          }}
          mb={4}
        >
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={lastPage}
            page={page}
            defaultPage={1}
            onChange={(_, value) => handlePageChange(value)}
            shape='rounded'
          />
          <Box></Box>
          <Box mr={2}>
            <AddBottomButton
              onclick={() =>
                navigate(
                  ROUTES.SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN
                    .main.href
                )
              }
            />
          </Box>
        </Box>
      </Box>
      <CampaignInfoDrawer
        open={campaignInfoOpen}
        onClose={() => setCampaignInfoOpen(false)}
        type={type}
        campaignId={campaignId}
      />
    </>
  );
};

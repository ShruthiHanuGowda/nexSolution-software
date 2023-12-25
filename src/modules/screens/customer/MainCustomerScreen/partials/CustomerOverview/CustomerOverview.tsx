import { Box, H5, IconButton } from '@flyksoft/design';
import { DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';

import { CustomerOverviewTable } from './partials';

export const CustomerOverview = () => {
  return (
    <>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          py: { lg: 5, xs: 2 },

          my: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            px: { lg: 4, xs: 4 },
          }}
        >
          <H5>Overview</H5>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
            }}
          >
            <IconButton>
              <UploadSvg />
            </IconButton>
            <IconButton>
              <DownloadSvg />
            </IconButton>
          </Box>
        </Box>
        <CustomerOverviewTable />
      </Box>
    </>
  );
};

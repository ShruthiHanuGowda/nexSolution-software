import { Box, H5, IconButton, Pagination } from '@flyksoft/design';
import { AddSvg, DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';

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
          minHeight: '460px',
          display: 'flex',
          flexDirection: 'column',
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
        <Box sx={{ flex: 1 }}>
          <CustomerOverviewTable />
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { lg: 4, xs: 4 },
          }}
        >
          <Pagination size='large' count={10} shape='rounded' />

          <IconButton
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              px: 1.5,
              py: 1.3,
              borderRadius: '15px',
            }}
          >
            <AddSvg />
          </IconButton>
        </Box>
      </Box>
    </>
  );
};

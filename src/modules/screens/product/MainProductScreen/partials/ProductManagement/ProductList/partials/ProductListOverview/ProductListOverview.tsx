import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconButton, useMediaQuery, useTheme } from '@mui/material';
import { exportProductApi, importProductApi } from 'apis/Product/ProductApi';
import { downloadCSV } from 'helpers/downloadCSV';
import { useSetAtom } from 'jotai';

import { Box, Hidden } from '@flyksoft/design';
import { DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { ProductListOverviewTableMobile } from './partials/ProductListOverviewMobile/ProductListOverviewMobile';
import { ProductListOverviewTable } from './partials/ProductListOverviewTable/ProductListOverviewTable';
export const ProductListOverview = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const setAlert = useSetAtom(alertAtom);

  const DownloadHandler = async () => {
    try {
      const url = await exportProductApi();

      downloadCSV(url.file, 'ProductsListExport');
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
    }
  };
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'end',
          px: { lg: 4, xs: 2 },
          pb: { lg: 2.5, xs: 1.5 },
        }}
      >
        {/* <H5 sx={{ fontWeight: 600 }}>Overview</H5> */}
        <Box
          sx={{
            display: 'flex',
            gap: 2,
          }}
        >
          <IconButton
            onClick={() => {
              hiddenFileInput?.current?.click();
            }}
          >
            <UploadSvg />
            <input
              id='fileInput'
              style={{
                display: 'none',
              }}
              ref={hiddenFileInput}
              type='file'
              onChange={async (e) => {
                if (e.target.files) {
                  const file = e.target.files[0];
                  const formData = new FormData();
                  formData.append('file', file);

                  try {
                    await importProductApi(formData);

                    setAlert({
                      open: true,
                      message: 'upload excell successfuly!',
                      severity: 'success',
                    });
                  } catch (e: any) {
                    setAlert({
                      open: true,
                      message: `${e.response.data.error ? e.response.data.error : '  upload excell  unsuccessfully!'}`,
                      severity: 'error',
                    });
                  }
                }
              }}
            />
          </IconButton>
          <IconButton
            onClick={() => {
              DownloadHandler();
            }}
          >
            <DownloadSvg />
          </IconButton>
        </Box>
      </Box>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
        }}
      >
        <Hidden lgDown>
          <Box sx={{ flex: 1 }}>
            <ProductListOverviewTable />
          </Box>
        </Hidden>
        <Hidden lgUp>
          <ProductListOverviewTableMobile />
        </Hidden>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4,
            '& button': {
              fontWeight: 600,
            },
          }}
          ml={4}
          mb={4}
        >
          {/* <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={4}
            defaultPage={0}
            shape='rounded'
          /> */}
        </Box>
      </Box>
    </>
  );
};

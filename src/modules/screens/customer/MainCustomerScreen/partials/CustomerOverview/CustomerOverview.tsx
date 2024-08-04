import { CircularProgress, Pagination, useMediaQuery, useTheme } from '@mui/material';
import {
  exportCustomerApi,
  importCustomerApi,
  useDeleteCustomerMutation,
} from 'apis/Customer/customerApi';
import { downloadCSV } from 'helpers/downloadCSV';
import { useAtom, useSetAtom } from 'jotai';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Box, Hidden, IconButton } from '@flyksoft/design';
import { AddSvg, DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ROUTES } from '@flyksoft/routes/router';



import { TableSearchAndFilter } from '../TableSearchAndFilter';
import { customerQuerySearch } from '../TableSearchAndFilter/partials';
import {
  CustomerOverviewTable,
  CustomerOverviewTableMobile,
  selectDeleteCustomerAtom,
} from './partials';

export const CustomerOverview = ({ customers, totalCustomers }) => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const setAlert = useSetAtom(alertAtom);
  const [selectedDeleteCustomer, setSelectedDeleteCustomer] = useAtom(
    selectDeleteCustomerAtom
  );
  const [uploadLoading, setUploadLoading] = useState<boolean>(false);
  const [downloadLoading, setDownloadLoading] = useState<boolean>(false);

  const { t } = useTranslation();
  const deleteCustomer = useDeleteCustomerMutation();

  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const handleDelete = () => {
    deleteCustomer.mutate(selectedDeleteCustomer.id!);
    setSelectedDeleteCustomer(null);
  };

  const DownloadHandler = async () => {
    setDownloadLoading(true);
    try {
      const url = await exportCustomerApi();

      downloadCSV(url.file, 'CustomerListExport');
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
    }
    setDownloadLoading(false);
  };
  // if (!customers) {
  //   return <Loading />;
  // }

  return (
    <>
      <GetPermissionModal
        open={selectedDeleteCustomer?.id}
        onClose={() => setSelectedDeleteCustomer(null)}
        onCancelation={() => setSelectedDeleteCustomer(null)}
        onPermission={handleDelete}
        title={`${t('Delete Customer')} ${selectedDeleteCustomer?.name}`}
        subtitle={t(
          'This action cannot be undone. Are you sure you want to proceed?'
        )}
        permButtonText={t('Delete')}
      />
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          py: 0,//{ lg: 5, xs: 2 },
          pb: 2,
          my: 0,
          height: "calc(100vh - 135px)",
          overflowY: 'scroll',
          display: 'flex',
          flexDirection: 'column',
          // position: 'relative'
        }}
      >
        <Box
          sx={{
            background: '#F7F7F9',
            display: 'flex',
            justifyContent: 'space-between',
            px: 2,
            py: 2,
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          <TableSearchAndFilter />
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
              {
                uploadLoading ?
                  <CircularProgress
                    size={'1.5rem'}
                  />
                  :
                  <UploadSvg />
              }
              <input
                id='fileInput'
                style={{
                  display: 'none',
                }}
                ref={hiddenFileInput}
                type='file'
                onChange={async (e) => {
                  if (e.target.files) {
                    setUploadLoading(true);
                    const file = e.target.files[0];
                    const formData = new FormData();
                    formData.append('file', file);
                    try {
                      await importCustomerApi(formData);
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
                    setUploadLoading(false);
                  }
                }}
              />
            </IconButton>
            <IconButton
              onClick={() => {
                DownloadHandler();
              }}
            >
              {
                downloadLoading ?
                  <CircularProgress
                    size={'1.5rem'}
                  />
                  :
                  <DownloadSvg />
              }
            </IconButton>
          </Box>
        </Box>
        <Hidden lgDown>
          <Box sx={{ flex: 1 }}>
            <CustomerOverviewTable customers={customers} />
          </Box>
        </Hidden>
        <Hidden lgUp>
          <CustomerOverviewTableMobile customers={customers} />
        </Hidden>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { lg: 4, xs: 2 },
            pt: 4,
            '& button': {
              fontWeight: 600,
            },
            pb: { lg: 0, xs: 3 },
          }}
        >
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={Math.ceil(totalCustomers / customerFilter.itemCount)}
            defaultPage={customerFilter.page ?? ' '}
            shape='rounded'
            onChange={(event, value) => {

              setCustomerFilter({ ...customerFilter, page: value })

            }
            }
          />

          <IconButton
            onClick={() => navigate(ROUTES.ADD_CUSTOMER.main.href)}
            sx={{
              position: 'absolute',
              bottom: '18px',
              right: '70px',
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              px: { lg: 1.5, xs: 1 },
              py: { lg: 1.3, xs: 1 },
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

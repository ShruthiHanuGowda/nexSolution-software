import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useDeleteManualPackage,
  useGetManualPackages,
} from 'apis/settings/PackageSetup/PackageSetup';
import { ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Box, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

import { ManualPackageTable } from './ManualPackageTable/ManualPackageTable';

const TABLE_HEADERS = ['Date', 'Package Name', 'Customer', 'Status', 'Price'];

const PackageList = () => {
  const { t } = useTranslation();
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const { data: manualPackageData, isLoading } = useGetManualPackages(page);
  const {
    deleteManualPackageHandler,
    isLoading: deleteIsLoading,
    isSuccess: deleteIsSuccess,
  } = useDeleteManualPackage();
  const [deleteModal, setDeleteModal] = useState(false);
  const DropMenueItems = [
    {
      lable: 'Edit',
      onClick: (id: string) => {
        navigate(
          ROUTES.SETTING_MANUAL_PACKAGE_DETAILS_BASE.main.href + '/' + id
        );
      },
      icon: <></> as ReactNode,
    },
    {
      lable: 'Delete',
      onClick: (id: any) => setDeleteModal(true),
      icon: <></> as ReactNode,
    },
  ];
  const handlePageChange = (page: number) => {
    setPage(page);
  };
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
            <PackageSetupSideBar />
          </Grid>
        )}
        <Grid
          sx={{ position: 'relative' }}
          item
          xl={9.5}
          lg={8.5}
          md={9}
          sm={12}
          xs={12}
          pb={45}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            mb={4}
            ml={4}
            mt={6}
          >
            <Box>
              <InputText
                size='tiny'
                sx={{
                  width: '368px',
                  '& .MuiInputBase-root': {
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }}
                placeholder={t('Search by name or phone number')}
                InputProps={{
                  endAdornment: <SearchSvg />,
                }}
              />
            </Box>
          </Box>
          {isLoading || deleteIsLoading ? (
            <Skeleton />
          ) : (
            <ManualPackageTable
              headers={TABLE_HEADERS}
              rows={manualPackageData?.results}
              DropMenueItems={DropMenueItems}
              lastPage={manualPackageData?.lastPage}
              handlePageChange={handlePageChange}
              page={page}
            />
          )}
        </Grid>
      </Grid>
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => { }}//deleteManualPackageHandler(id!)
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title={t('Delete Manual Package')}
        subtitle={t('Are you sure you want to delete this manaual package?')}
        permButtonText={t('Confirm')}
      />
    </>
  );
};
export default PackageList;
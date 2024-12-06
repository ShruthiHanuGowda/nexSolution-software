import { Button } from '@mui/material';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, IconButton } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { DownloadSvg, FilterSvg, SearchSvg, UploadSvg } from '@flyksoft/icons/svg';

import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { CircularProgress } from '@mui/material';
import { exportProductApi, importProductApi } from 'apis/Product/ProductApi';
import { downloadCSV } from 'helpers/downloadCSV';
import { selectedBranchAtom } from 'store/jotai/branch';
import {
  ProductListFilterDrawer,
  productQuerySearch,
} from './partials/ProductListFilterDrawer/ProductListFilterDrawer';
export const ProductListTableAndFilter = () => {
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const [productFilter, setProductFilter] = useAtom(productQuerySearch);
  const globalBranch = useAtomValue(selectedBranchAtom);
  const hasFilterProduct =
    productFilter.vendor || productFilter.category || productFilter.query;
  const { t } = useTranslation();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const [uploadLoading, setUploadLoading] = useState<boolean>(false);
  const [downloadLoading, setDownloadLoading] = useState<boolean>(false);

  const setAlert = useSetAtom(alertAtom);

  const DownloadHandler = async () => {
    try {
      setDownloadLoading(true);
      const url = await exportProductApi();

      downloadCSV(url.file, 'ProductsListExport');
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
    }

    setDownloadLoading(false);
  };
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          padding: '20px 0',
          background: '#F7F7F9',
          zIndex: 100,
        }}
      >
        <Box>
          <InputText
            value={productFilter?.query}
            onChange={(e) =>
              setProductFilter({ ...productFilter, query: e.target.value })
            }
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
            placeholder={t('Search by name')}
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
          <IconButton
            onClick={() => setOpenTableFilterDrawer(true)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              mr: 1,
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              p: 1,
              ml: 3,
              borderRadius: '15px',
            }}
          >
            <FilterSvg />
          </IconButton>
          {hasFilterProduct && (
            <Button
              sx={{ px: 1, mr: 1 }}
              variant='outlined'
              onClick={() =>
                setProductFilter({
                  ...productFilter,
                  vendor: '',
                  category: '',
                  sortBy: 'category',
                  query: '',
                  page: 1,
                })
              }
            >
              {t('Clear Filters')}
            </Button>
          )}
        </Box>
        <Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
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
                        if (globalBranch?.id) {
                          await importProductApi(globalBranch?.id, formData);

                          setAlert({
                            open: true,
                            message: 'upload excell successfuly!',
                            severity: 'success',
                          });
                          setUploadLoading(false);
                          return;
                        }

                        setAlert({
                          open: true,
                          message: `Please select a branch at top!`,
                          severity: 'error',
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
        </Box>
      </Box>
      <ProductListFilterDrawer
        open={openTableFilterDrawer}
        onClose={() => setOpenTableFilterDrawer(false)}
      />
    </>
  );
};

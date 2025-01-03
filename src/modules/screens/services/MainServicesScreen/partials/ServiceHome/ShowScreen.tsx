import { exportServicetApi, importServiceApi } from 'apis/Service/serviceApis';
import { downloadCSV } from 'helpers/downloadCSV';
import { useAtomValue, useSetAtom } from 'jotai';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Body2 } from '@flyksoft/design/components';
import { Box, Grid, IconButton } from '@flyksoft/design/components/importer';
import { DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { CircularProgress } from '@mui/material';
import { selectedBranchAtom } from 'store/jotai/branch';

const ServiceHome = () => {
  const [uploadLoading, setUploadLoading] = useState<boolean>(false);
  const [downloadLoading, setDownloadLoading] = useState<boolean>(false);
  const { t } = useTranslation();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const setAlert = useSetAtom(alertAtom);
  const globalBranch = useAtomValue(selectedBranchAtom);
  const DownloadHandler = async () => {
    try {
      setDownloadLoading(true);
      const url = await exportServicetApi();

      await downloadCSV(url.file, 'ServiceListExport');
      setDownloadLoading(false);
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
      setDownloadLoading(false);
    }
  };

  return (
    <Grid container p={4} sx={{ position: 'relative' }}>
      <Grid item lg={12}>
        <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
          {t('Manage Your Services')}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2
          fontSize={16}
          fontWeight={500}
          sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
        >
          {t(
            'You can create new service categories and services or change the details (e.g. price, duration) of existing services.'
          )}
        </Body2>
      </Grid>
      <Box
        sx={{
          position: 'absolute',
          top: 20,
          right: 20,
          gap: 2,
          display: 'flex',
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
                setUploadLoading(true)
                const file = e.target.files[0];
                const formData = new FormData();
                formData.append('file', file);

                try {
                  if (globalBranch?.id) {
                    await importServiceApi(globalBranch.id, formData);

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
                    message: 'Please select a branch at top!',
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
      {/* <FullCalendar
        plugins={[dayGridPlugin]}
        initialView='dayGridMonth'
        weekends={false}
        events={[
          { title: 'event 1', date: '2019-04-01' },
          { title: 'event 2', date: '2019-04-02' },
        ]}
      /> */}
    </Grid>
  );
};

export default ServiceHome;
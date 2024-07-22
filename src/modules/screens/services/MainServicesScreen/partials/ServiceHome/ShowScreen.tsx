import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { exportServicetApi, importServiceApi } from 'apis/Service/serviceApis';
import { downloadCSV } from 'helpers/downloadCSV';
import { useSetAtom } from 'jotai';

import { Body1, Body2 } from '@flyksoft/design/components';
import { Box, Grid, IconButton } from '@flyksoft/design/components/importer';
import { DownloadSvg, UploadSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
export const ServiceHome = () => {
  const { t } = useTranslation();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const setAlert = useSetAtom(alertAtom);
  const DownloadHandler = async () => {
    try {
      const url = await exportServicetApi();

      downloadCSV(url.file, 'ServiceListExport');
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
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
                  await importServiceApi(formData);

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

import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionReportsType = {
  perms: { accessCompanyReports: boolean };
  setEmployeePermission: any;
};

export const PermissionReports: React.FC<PermissionReportsType> = (props) => {
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: 2,
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Reports')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              accessCompanyReports: !prevState.accessCompanyReports,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can access company reports')}
              </Body1>
            </>
          }
          subTitle={t('Grants access to all available reports')}
          checked={props.perms.accessCompanyReports}
        />
      </Box>
    </Box>
  );
};

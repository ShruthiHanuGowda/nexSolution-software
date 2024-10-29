
import { useTranslation } from 'react-i18next';

import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';


export const PermissionEmailMarketing = ({
  props,
  employee
}: {
  props: {
    editCampaigns: boolean;
    sendCampaigns: boolean;
  },
  employee: string
}) => {

  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
  const [dropDown, setDropDown] = useState(false)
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
        pb: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 4, xs: 2 }, flexGrow: 1 }}>{t('Email marketingr')}</Subtitle2>
        <SwitchChangerLongType
          checked={false}
          onChange={() => { }}
          label={""}
          subTitle={""}
        />
        <KeyboardArrowDownIcon style={{ cursor: 'pointer' }} onClick={() => setDropDown(!dropDown)} />
      </div>
      {
        dropDown && <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                editCampaigns: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                editCampaigns: e.target.checked
              });
            }}
            checked={props.editCampaigns}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can edit campaigns')}
                </Body1>
              </>
            }
            subTitle={t('Create and modify email campaigns.')}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                sendCampaigns: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                sendCampaigns: e.target.checked
              });
            }}
            checked={props.sendCampaigns}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can send campaigns')}
                </Body1>
              </>
            }
            subTitle={t(
              'Send email marketing campaigns or schedule them for sending.'
            )}
          />
        </Box>}
    </Box>
  );
};

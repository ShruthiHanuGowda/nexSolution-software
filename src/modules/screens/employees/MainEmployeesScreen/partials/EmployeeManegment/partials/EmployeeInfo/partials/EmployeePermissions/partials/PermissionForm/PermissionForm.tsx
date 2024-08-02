
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { useAtom } from 'jotai';
import { employeePermissionsAtom } from '../../EmployeePermissions';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';

export const PermissionForm = ({
  props,
  employee
}:{
  props:{
    manageFormTemplates: boolean;
    viewAllFormSubmissions: boolean;
    viewIndividualFormSubmissions: boolean;
  },
  employee: string
}
) => {

  const [employeePermissions,setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Form')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.viewIndividualFormSubmissions}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              viewIndividualFormSubmissions:
               e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              viewIndividualFormSubmissions:
               e.target.checked,
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view individual form submissions')}
              </Body1>
            </>
          }
          subTitle={t(
            'View form submissions attached to appointments that are visible to this person. Does not grant access to the Form Submission screen.'
          )}
        />
        <SwitchChangerLongType
          checked={props.viewAllFormSubmissions}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              viewAllFormSubmissions: e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              viewAllFormSubmissions:
               e.target.checked,
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view all form submissions')}
              </Body1>
            </>
          }
          subTitle={t('Grants access to the Form Submission screen.')}
        />
        <SwitchChangerLongType
          checked={props.manageFormTemplates}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageFormTemplates: e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              manageFormTemplates:
               e.target.checked,
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage form templates')}
              </Body1>
            </>
          }
          subTitle={t(
            'Create and modify form templates via the Setting screen.'
          )}
        />
      </Box>
    </Box>
  );
};

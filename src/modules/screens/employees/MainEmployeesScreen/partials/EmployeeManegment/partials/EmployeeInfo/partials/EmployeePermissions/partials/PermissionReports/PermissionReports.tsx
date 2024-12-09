import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionReports = ({
  props,
  employee
}: {
  props: { accessCompanyReports: boolean },
  employee: string
}) => {

  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(props.accessCompanyReports); // Initialize with the prop value

  // Update the main toggle based on the props received
  useEffect(() => {
    setToggleSelect(props.accessCompanyReports);
  }, [props.accessCompanyReports]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;
    setToggleSelect(newToggleSelect);

    // Update permissions in state and API
    setEmployeePermission((prevState) => ({
      ...prevState,
      accessCompanyReports: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      accessCompanyReports: newToggleSelect,
    });
  };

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
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Reports')}</Subtitle2>
        <SwitchChangerLongType
          checked={toggleSelect}
          onChange={handleAllPermission}
          label={""}
          subTitle={""}
        />
        <KeyboardArrowDownIcon style={{ cursor: 'pointer' }} onClick={() => setDropDown(!dropDown)} />
      </div>

      {dropDown && (
        <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          {/* <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: newChecked
              });
            }}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can access company reports')}
              </Body1>
            }
            subTitle={t('Grants access to all available reports')}
            checked={props.accessCompanyReports}
          /> */}
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Sales reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Employee reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Employee reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Gift card reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Gift card reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Membership reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Membership reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Package reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Package reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Payment reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Payment reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Inventory reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Inventory reports')}
            checked={props.accessCompanyReports}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessCompanyReports: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                accessCompanyReports: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access Business reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Business reports')}
            checked={props.accessCompanyReports}
          />

        </Box>
      )}
    </Box>
  );
};

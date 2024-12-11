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
                  {t('Can access Service Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Service Sales reports')}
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
                  {t('Can access Product Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Product Sales reports')}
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
                  {t('Can access Sales Forecast reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Sales Forecast reports')}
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
                  {t('Can access Employee Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Employee Sales reports')}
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
                  {t('Can access Booking & Rebooking reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Booking & Rebooking reports')}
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
                  {t('Can access Days Off reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Days Off reports')}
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
                  {t('Can access Gift Card Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Gift Cards Sales reports')}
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
                  {t('Can access Gift Cards Usage reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Gift Cards Usage reports')}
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
                  {t('Can access Memberships Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Memberships Sales reports')}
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
                  {t('Can access Memberships Cancellation reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Memberships Cancellation reports')}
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
                  {t('Can access Packages Summary reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Packages Summary reports')}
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
                  {t('Can access Packages Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Packages Sales reports')}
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
                  {t('Can access Payment Summary reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Payment Summary reports')}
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
                  {t('Can access Payment Details reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Payment Details reports')}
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
                  {t('Can access Refund reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Refund reports')}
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
                  {t('Can access Product Inventory reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Product Inventory reports')}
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
                  {t('Can access Purchase Details Date Range reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Purchase Details Date Range reports')}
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
                  {t('Can access Stock Value Report On Current Date reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Stock Value Report On Current Date reports')}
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
                  {t('Can access Item Purchase Details In Date Range reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Item Purchase Details In Date Range reports')}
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
                  {t('Can access Backbar Report reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Backbar Report reports')}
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
                  {t('Can access Cashflow reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Cashflow reports')}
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
                  {t('Can access Business Intelligence: Appointments reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Business Intelligence: Appointments reports')}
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
                  {t('Can access Business Intelligence Sales reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Business Intelligence Sales reports')}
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
                  {t('Can access Business Intelligence Forecast reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Business Intelligence Forecast reports')}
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
                  {t('Can access Customer Retention reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Customer Retention reports')}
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
                  {t('Can access Appointment Cancellation reports')}
                </Body1>
              </>
            }
            subTitle={t('Grants access to Appointment Cancellation reports')}
            checked={props.accessCompanyReports}
          />
        </Box>
      )}
    </Box>
  );
};

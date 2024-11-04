import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionSetting = ({
  props,
  employee
}: {
  props: {
    manageEmployees: boolean;
    managePaymentsAccounts: boolean;
    manageServiceSettings: boolean;
    businessDetails: boolean;
    calendarAppointment: boolean;
    timeClock: boolean;
    paymentCheckout: boolean;
    marketing: boolean;
    onlineBooking: boolean;
    messageSetting: boolean;
    cashDrawer: boolean;
    payroll: boolean;
    formTemplate: boolean;
    membership: boolean;
    giftCard: boolean;
    packageSetup: boolean;
    discount: boolean;
    resources: boolean;
  },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(false);

  // Update the main toggle based on the props received
  useEffect(() => {
    const {
      businessDetails,
      calendarAppointment,
      timeClock,
      paymentCheckout,
      marketing,
      onlineBooking,
      messageSetting,
      cashDrawer,
      payroll,
      formTemplate,
      membership,
      giftCard,
      packageSetup,
      discount,
      resources,
    } = props;

    // Check if any permission is granted
    const hasAnyPermission = [
      businessDetails, calendarAppointment, timeClock, paymentCheckout,
      marketing, onlineBooking, messageSetting, cashDrawer,
      payroll, formTemplate, membership, giftCard, packageSetup,
      discount, resources
    ].some(Boolean);

    setToggleSelect(hasAnyPermission);
  }, [props]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;
    setToggleSelect(newToggleSelect);

    // Update all permissions in state and API
    setEmployeePermission((prevState) => {
      const updatedPermissions = {
        businessDetails: newToggleSelect,
        calendarAppointment: newToggleSelect,
        timeClock: newToggleSelect,
        paymentCheckout: newToggleSelect,
        marketing: newToggleSelect,
        onlineBooking: newToggleSelect,
        messageSetting: newToggleSelect,
        cashDrawer: newToggleSelect,
        payroll: newToggleSelect,
        formTemplate: newToggleSelect,
        membership: newToggleSelect,
        giftCard: newToggleSelect,
        packageSetup: newToggleSelect,
        discount: newToggleSelect,
        resources: newToggleSelect,
      };
      return { ...prevState, ...updatedPermissions };
    });

    updateEmployeePermissions({
      ...employeePermissions,
      businessDetails: newToggleSelect,
      calendarAppointment: newToggleSelect,
      timeClock: newToggleSelect,
      paymentCheckout: newToggleSelect,
      marketing: newToggleSelect,
      onlineBooking: newToggleSelect,
      messageSetting: newToggleSelect,
      cashDrawer: newToggleSelect,
      payroll: newToggleSelect,
      formTemplate: newToggleSelect,
      membership: newToggleSelect,
      giftCard: newToggleSelect,
      packageSetup: newToggleSelect,
      discount: newToggleSelect,
      resources: newToggleSelect,
    });
  };

  const handleIndividualPermissionChange = (permission: keyof typeof props, newValue: boolean) => {
    // Update individual permission
    setEmployeePermission((prevState) => ({
      ...prevState,
      [permission]: newValue,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      [permission]: newValue,
    });

    // Update main toggle based on individual permission
    const hasAnyPermission = Object.keys(props).some(key => props[key] || (key === permission && newValue));
    setToggleSelect(hasAnyPermission);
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
        pb: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Setting')}</Subtitle2>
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
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('businessDetails', e.target.checked)}
            checked={props.businessDetails}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Business Setup')}</Body1>}
            subTitle={t('Grants access to all Business Setup')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('packageSetup', e.target.checked)}
            checked={props.packageSetup}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Package')}</Body1>}
            subTitle={t('Grants access to all Package')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('giftCard', e.target.checked)}
            checked={props.giftCard}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Gift Cards')}</Body1>}
            subTitle={t('Grants access to all Gift Cards')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('membership', e.target.checked)}
            checked={props.membership}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Membership')}</Body1>}
            subTitle={t('Grants access to all Membership')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('timeClock', e.target.checked)}
            checked={props.timeClock}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Time Clock')}</Body1>}
            subTitle={t('Grants access to all Time Clock')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('marketing', e.target.checked)}
            checked={props.marketing}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Marketing')}</Body1>}
            subTitle={t('Grants access to all Marketing')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('onlineBooking', e.target.checked)}
            checked={props.onlineBooking}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Online Booking')}</Body1>}
            subTitle={t('Grants access to all Online Booking')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('messageSetting', e.target.checked)}
            checked={props.messageSetting}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Message Setting')}</Body1>}
            subTitle={t('Grants access to all Message Setting')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('cashDrawer', e.target.checked)}
            checked={props.cashDrawer}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Cash Drawer')}</Body1>}
            subTitle={t('Grants access to all Cash Drawer')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('payroll', e.target.checked)}
            checked={props.payroll}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Payroll')}</Body1>}
            subTitle={t('Grants access to all Payroll')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('formTemplate', e.target.checked)}
            checked={props.formTemplate}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Form Templates')}</Body1>}
            subTitle={t('Grants access to all Form Templates')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('discount', e.target.checked)}
            checked={props.discount}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Discounts')}</Body1>}
            subTitle={t('Grants access to all Discounts')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('resources', e.target.checked)}
            checked={props.resources}
            label={<Body1 sx={{ mb: 1, fontWeight: 600 }}>{t('Can access Resources')}</Body1>}
            subTitle={t('Grants access to all Resources')}
          />
        </Box>
      )}
    </Box>
  );
};

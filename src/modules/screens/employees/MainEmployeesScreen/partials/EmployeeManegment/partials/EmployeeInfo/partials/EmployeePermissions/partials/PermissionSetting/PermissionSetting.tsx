import { useTranslation } from 'react-i18next';
import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { FormControlLabel, Radio } from '@mui/material';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import styled from 'styled-components';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  '& .MuiStyledFormControlLabel-label': {
    fontSize: '15px', // Change label size here
  },
}));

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

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);

  const [dropDown, setDropDown] = useState(false)
  const { t } = useTranslation();
  const [toggleSelect, setToggleSelect] = useState(false);
  // const [selected, setSelected] = useState(false);

  // const handleChange = () => {
  //   setSelected(!selected)
  // };

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect
    console.log("newToggleSelect", newToggleSelect)
    setToggleSelect(newToggleSelect)

    setEmployeePermission((prevState) => ({
      ...prevState,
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
      resources: newToggleSelect
    }));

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
      resources: newToggleSelect
    });
  }
  const CustomRadio = (props) => {
    return (
      <Radio
        {...props}
        sx={{
          '& svg': {
            width: 20, // Set the width of the radio button
            height: 20, // Set the height of the radio button
          },
        }}
      />
    );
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
      {
        dropDown && <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          {/* <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageEmployees: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                manageEmployees: e.target.checked
              });
            }}
            checked={props.manageEmployees}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can manage employees')}
                </Body1>
              </>
            }
            subTitle={
              t(
                'Add employee, change work hours and service assignments etc. Does not grant access to the permissions, and compensation tabs.'
              )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageServiceSettings: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                manageServiceSettings: e.target.checked
              });
            }}
            checked={props.manageServiceSettings}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can manage service settings')}
                </Body1>
              </>
            }
            subTitle={t(
              'Create, and change services online booking service setting, etc.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                managePaymentsAccounts: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                managePaymentsAccounts: e.target.checked
              });
            }}
            checked={props.managePaymentsAccounts}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can manage payments accounts')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grant access to the Payments Accounts tab to review payouts etc.'
            )}
          /> */}
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                businessDetails: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                businessDetails: e.target.checked
              });
            }}
            checked={props.businessDetails}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Business Setup')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Business Setup'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                packageSetup: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                packageSetup: e.target.checked
              });
            }}
            checked={props.packageSetup}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Package')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Package'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                giftCard: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                giftCard: e.target.checked
              });
            }}
            checked={props.giftCard}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Gift Cards')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Gift Cards'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                membership: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                membership: e.target.checked
              });
            }}
            checked={props.membership}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Membership')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Membership'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                timeClock: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                timeClock: e.target.checked
              });
            }}
            checked={props.timeClock}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Time Clock')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Time Clock'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                marketing: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                marketing: e.target.checked
              });
            }}
            checked={props.marketing}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Marketing')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Marketing'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                onlineBooking: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                onlineBooking: e.target.checked
              });
            }}
            checked={props.onlineBooking}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Online Booking')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Online Booking'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                messageSetting: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                messageSetting: e.target.checked
              });
            }}
            checked={props.messageSetting}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Message Setting')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Message Setting'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                cashDrawer: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                cashDrawer: e.target.checked
              });
            }}
            checked={props.cashDrawer}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Cash Drawer')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Cash Drawer'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                payroll: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                payroll: e.target.checked
              });
            }}
            checked={props.payroll}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Payroll')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Payroll'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                formTemplate: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                formTemplate: e.target.checked
              });
            }}
            checked={props.formTemplate}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Form Templates')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Form Templates'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                discount: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                discount: e.target.checked
              });
            }}
            checked={props.discount}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Discount')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Discount'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                resources: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                resources: e.target.checked
              });
            }}
            checked={props.resources}
            label={
              <>
                <Body1 sx={{ mb: 1, marginTop: "15px", fontWeight: 600 }}>
                  {t('Can access Resources')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to all Resources'
            )}
          />
        </Box>
      }

      {/* {
        dropDown && <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={selectedValue}
            // onChange={handleChange}
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Business Setup')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Business Setup')}
            </Body1>
          </FormControl>
          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Package')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Package')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Gift Cards')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Gift Cards')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Membership')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Membership')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Time Clock')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Time Clock')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Marketing')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Marketing')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Online Booking')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access Online Booking')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Message Setting')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Message Setting')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Cash Drawer')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Cash Drawer')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Payroll')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Payroll')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Form Templates')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Form Templates')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Discount')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Discount')}
            </Body1>
          </FormControl>

          <FormControl>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
            >
              <StyledFormControlLabel
                value={""}
                control={<CustomRadio />}
                label={t('Can access Resources')} />
            </RadioGroup>
            <Body1 sx={{ ml: 4, fontSize: "14px", color: "GrayText" }}>
              {t('Grants access to all Resources')}
            </Body1>
          </FormControl>
        </Box>} */}
    </Box>
  );
};

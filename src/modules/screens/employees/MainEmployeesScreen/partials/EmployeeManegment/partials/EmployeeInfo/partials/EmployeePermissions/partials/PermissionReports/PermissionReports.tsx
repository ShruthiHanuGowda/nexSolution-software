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
  props: {
    salesReport: boolean;
    serviceSales: boolean;
    productSales: boolean;
    salesForecast: boolean;
    employeeSales: boolean;
    bookingRebooking: boolean;
    daysOff: boolean;
    giftCardSale: boolean;
    giftCardUsage: boolean;
    membershipSale: boolean;
    membershipCancellation: boolean;
    packageSummary: boolean;
    packagesSale: boolean;
    paymentSummary: boolean;
    paymentDetail: boolean;
    refund: boolean;
    productInventory: boolean;
    purchaseDetailDate: boolean;
    stockValue: boolean;
    itemPurchaseDetail: boolean;
    backbar: boolean;
    cashflow: boolean;
    businessIntelligenceAppointment: boolean;
    businessIntelligenceForecast: boolean;
    customerRetention: boolean;
    appointmentCancellation: boolean;
  },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(false); // Initialize with the prop value

  useEffect(() => {
    const servicePermissions = [
      "salesReport",
      "serviceSales",
      "productSales",
      "salesForecast",
      "employeeSales",
      'bookingRebooking',
      "daysOff",
      'giftCardSale',
      'giftCardUsage',
      'membershipSale',
      'membershipCancellation',
      'packageSummary',
      'packagesSale',
      'paymentSummary',
      'paymentDetail',
      'refund',
      'productInventory',
      'purchaseDetailDate',
      'stockValue',
      'itemPurchaseDetail',
      'backbar',
      'cashflow',
      'businessIntelligenceAppointment',
      'businessIntelligenceForecast',
      'customerRetention',
      'appointmentCancellation',
    ];

    const anyPermissionOn = servicePermissions.some(permission => employeePermissions[permission]);
    setToggleSelect(anyPermissionOn); // Set the main toggle to true if any individual permission is true
  }, [employeePermissions]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect; // Toggle the main switch

    // Define an array of the keys for the relevant calendar permissions
    const servicePermissions = [
      "salesReport",
      "serviceSales",
      "productSales",
      "salesForecast",
      "employeeSales",
      'bookingRebooking',
      "daysOff",
      'giftCardSale',
      'giftCardUsage',
      'membershipSale',
      'membershipCancellation',
      'packageSummary',
      'packagesSale',
      'paymentSummary',
      'paymentDetail',
      'refund',
      'productInventory',
      'purchaseDetailDate',
      'stockValue',
      'itemPurchaseDetail',
      'backbar',
      'cashflow',
      'businessIntelligenceAppointment',
      'businessIntelligenceForecast',
      'customerRetention',
      'appointmentCancellation',
    ];

    // // Create updated permissions object based on the new toggle state
    const updatedPermissions = servicePermissions.reduce((acc, permission) => {
      acc[permission] = newToggleSelect; // Set all calendar permissions to the new toggle state
      return acc;
    }, {});

    // // Update employee permissions in local state and the backend
    setEmployeePermission((prevState) => ({
      ...prevState,
      ...updatedPermissions,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      ...updatedPermissions,
    });

    // Update the toggle state
    setToggleSelect(newToggleSelect);
  };

  // Update the main toggle based on the props received
  // useEffect(() => {
  //   setToggleSelect(props.accessCompanyReports);
  // }, [props.accessCompanyReports]);

  // const handleAllPermission = () => {
  //   const newToggleSelect = !toggleSelect;
  //   setToggleSelect(newToggleSelect);

  //   // Update permissions in state and API
  //   setEmployeePermission((prevState) => ({
  //     ...prevState,
  //     accessCompanyReports: newToggleSelect,
  //   }));

  //   updateEmployeePermissions({
  //     ...employeePermissions,
  //     accessCompanyReports: newToggleSelect,
  //   });
  // };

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
                salesReport: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                salesReport: e.target.checked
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
            checked={props.salesReport}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                serviceSales: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                serviceSales: e.target.checked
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
            checked={props.serviceSales}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                productSales: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                productSales: e.target.checked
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
            checked={props.productSales}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                salesForecast: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                salesForecast: e.target.checked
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
            checked={props.salesForecast}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                employeeSales: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                employeeSales: e.target.checked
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
            checked={props.employeeSales}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                bookingRebooking: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                bookingRebooking: e.target.checked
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
            checked={props.bookingRebooking}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                daysOff: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                daysOff: e.target.checked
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
            checked={props.daysOff}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                giftCardSale: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                giftCardSale: e.target.checked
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
            checked={props.giftCardSale}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                giftCardUsage: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                giftCardUsage: e.target.checked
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
            checked={props.giftCardUsage}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                membershipSale: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                membershipSale: e.target.checked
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
            checked={props.membershipSale}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                membershipCancellation: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                membershipCancellation: e.target.checked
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
            checked={props.membershipCancellation}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                packageSummary: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                packageSummary: e.target.checked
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
            checked={props.packageSummary}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                packagesSale: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                packagesSale: e.target.checked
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
            checked={props.packagesSale}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                paymentSummary: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                paymentSummary: e.target.checked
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
            checked={props.paymentSummary}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                paymentDetail: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                paymentDetail: e.target.checked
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
            checked={props.paymentDetail}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                refund: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                refund: e.target.checked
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
            checked={props.refund}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                productInventory: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                productInventory: e.target.checked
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
            checked={props.productInventory}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                purchaseDetailDate: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                purchaseDetailDate: e.target.checked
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
            checked={props.purchaseDetailDate}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                stockValue: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                stockValue: e.target.checked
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
            checked={props.stockValue}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                itemPurchaseDetail: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                itemPurchaseDetail: e.target.checked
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
            checked={props.itemPurchaseDetail}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                backbar: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                backbar: e.target.checked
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
            checked={props.backbar}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                cashflow: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                cashflow: e.target.checked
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
            checked={props.cashflow}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                businessIntelligenceAppointment: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                businessIntelligenceAppointment: e.target.checked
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
            checked={props.businessIntelligenceAppointment}
          />
          {/* <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                businessIntelligenceAppointment: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                businessIntelligenceAppointment: e.target.checked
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
            checked={props.businessIntelligenceAppointment}
          /> */}
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                businessIntelligenceForecast: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                businessIntelligenceForecast: e.target.checked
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
            checked={props.businessIntelligenceForecast}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                customerRetention: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                customerRetention: e.target.checked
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
            checked={props.customerRetention}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                appointmentCancellation: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                appointmentCancellation: e.target.checked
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
            checked={props.appointmentCancellation}
          />
        </Box>
      )}
    </Box>
  );
};

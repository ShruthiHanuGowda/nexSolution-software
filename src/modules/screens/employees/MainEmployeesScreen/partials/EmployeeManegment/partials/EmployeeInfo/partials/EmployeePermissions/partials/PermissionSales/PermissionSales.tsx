import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionSales = ({
  props,
  employee,
}: {
  props: {
    refundPayments: boolean;
    sellNonRetailProducts: boolean;
    startCheckoutAndModifySales: boolean;
    viewAllSales: boolean;
    viewIndividualSales: boolean;
    viewListOfOwnSales: boolean;
    editInvoice: boolean;
  },
  employee: string,
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const [dropDown, setDropDown] = useState(false);
  const { t } = useTranslation();
  const [toggleSelect, setToggleSelect] = useState(false);

  // Effect to update the main toggle based on individual permissions
  useEffect(() => {
    const anyPermissionOn = props.viewIndividualSales || props.viewAllSales ||
      props.startCheckoutAndModifySales ||
      props.sellNonRetailProducts ||
      props.viewListOfOwnSales ||
      props.refundPayments || props.editInvoice;
    setToggleSelect(anyPermissionOn);
  }, [props]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;
    setToggleSelect(newToggleSelect);

    const updatedPermissions = {
      viewIndividualSales: newToggleSelect,
      viewAllSales: newToggleSelect,
      startCheckoutAndModifySales: newToggleSelect,
      sellNonRetailProducts: newToggleSelect,
      viewListOfOwnSales: newToggleSelect,
      refundPayments: newToggleSelect,
      editInvoice: newToggleSelect,
    };

    // Update state and API with new permissions
    setEmployeePermission((prevState) => ({
      ...prevState,
      ...updatedPermissions,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      ...updatedPermissions,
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
        pb: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Sales')}</Subtitle2>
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
                viewIndividualSales: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewIndividualSales: newChecked,
              });
            }}
            checked={props.viewIndividualSales}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view individual sales on calendar')}
              </Body1>
            }
            subTitle={t(
              'Turn off this setting if you don’t want to collect credit cards for services booked with this employee online.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewAllSales: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewAllSales: newChecked,
              });
            }}
            checked={props.viewAllSales}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view all sales')}
              </Body1>
            }
            subTitle={t(
              'Viewing only. Grants access to the sales screen, does not allow modifying of sales'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                startCheckoutAndModifySales: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                startCheckoutAndModifySales: newChecked,
              });
            }}
            checked={props.startCheckoutAndModifySales}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can start a checkout and modify sales')}
              </Body1>
            }
            subTitle={t(
              'Take payments, reopen closed sales, make changes to services and products in a sale, etc.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                sellNonRetailProducts: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                sellNonRetailProducts: newChecked,
              });
            }}
            checked={props.sellNonRetailProducts}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can sell non-retail products')}
              </Body1>
            }
            subTitle={t(
              'Add products from “non-retail” categories during checkout. Can be helpful for tracking internal product usage (professional-use items).'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewListOfOwnSales: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewListOfOwnSales: newChecked,
              });
            }}
            checked={props.viewListOfOwnSales}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change own time blocks')}
              </Body1>
            }
            subTitle={t(
              'Add, change, and remove time blocks on other people’s calendar.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                refundPayments: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                refundPayments: newChecked,
              });
            }}
            checked={props.refundPayments}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can refund payments')}
              </Body1>
            }
            subTitle={t(
              'Applies only to credit cards collected via Flyksoft Pay.'
            )}
          /> */}
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewIndividualSales: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewIndividualSales: e.target.checked,
              });
            }}
            checked={props.viewIndividualSales}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can view individual sales on calendar')}
                </Body1>
              </>
            }
            subTitle={t(
              'Turn off this setting if you don’t want to collect credit cards for services booked with this employee online.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewAllSales: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewAllSales: e.target.checked,
              });
            }}
            checked={props.viewAllSales}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can view all sales')}{' '}
                </Body1>
              </>
            }
            subTitle={t(
              'Viewing only. Grants access to the sales screen, does not allow modifying of sales'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                startCheckoutAndModifySales:
                  e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                startCheckoutAndModifySales: e.target.checked,
              });
            }}
            checked={props.startCheckoutAndModifySales}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can start a checkout and modify sales')}
                </Body1>
              </>
            }
            subTitle={t(
              'Take payments, reopen closed sales, make change to services and products in a sale, etc.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                sellNonRetailProducts: e.target.value,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                sellNonRetailProducts: e.target.checked,
              });
            }}
            checked={props.sellNonRetailProducts}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can sell non-retail products')}
                </Body1>
              </>
            }
            subTitle={t(
              'Add products from “non-retail” categories during checkout. Can be helpful for tracking internal product usage (professional-use items).'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewListOfOwnSales: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewListOfOwnSales: e.target.checked,
              });
            }}
            checked={props.viewListOfOwnSales}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can create and change own time blocks')}
                </Body1>
              </>
            }
            subTitle={t(
              'Add, change, and remove time blocks on other people’s calendar.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                refundPayments: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                refundPayments: e.target.checked,
              });
            }}
            checked={props.refundPayments}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can refund payments')}
                </Body1>
              </>
            }
            subTitle={t(
              'Applies only to credit cards collected via Flyksoft Pay.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                editInvoice: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                editInvoice: e.target.checked,
              });
            }}
            checked={props.editInvoice}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can Edit Invoice')}
                </Body1>
              </>
            }
            subTitle={t(
              'can edit existing invoice in invoice page.'
            )}
          />
        </Box>
      )}
    </Box>
  );
};

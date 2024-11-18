import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionProducts = ({
  props,
  employee
}: {
  props: { manageProducts: boolean; managePurchaseOrders: boolean },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(
    props.manageProducts || props.managePurchaseOrders // Initialize based on props
  );

  // Update the main toggle based on the props received
  useEffect(() => {
    setToggleSelect(props.manageProducts || props.managePurchaseOrders);
  }, [props.manageProducts, props.managePurchaseOrders]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;
    setToggleSelect(newToggleSelect);

    // Update permissions in state and API
    setEmployeePermission((prevState) => ({
      ...prevState,
      manageProducts: newToggleSelect,
      managePurchaseOrders: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      manageProducts: newToggleSelect,
      managePurchaseOrders: newToggleSelect,
    });
  };

  const handleIndividualPermissionChange = (permission: 'manageProducts' | 'managePurchaseOrders', newValue: boolean) => {
    // Update individual permission
    setEmployeePermission((prevState) => ({
      ...prevState,
      [permission]: newValue,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      [permission]: newValue,
    });

    // Check if either permission is granted to update the main toggle
    const hasAnyPermission = props.manageProducts || props.managePurchaseOrders || newValue;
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
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Products')}</Subtitle2>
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
            checked={props.manageProducts}
            onChange={(e) => handleIndividualPermissionChange('manageProducts', e.target.checked)}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage products')}
              </Body1>
            }
            subTitle={t(
              'Create, change, delete products. Allows manual inventory changes. Not required to add products during checkout.'
            )}
          />
          <SwitchChangerLongType
            checked={props.managePurchaseOrders}
            onChange={(e) => handleIndividualPermissionChange('managePurchaseOrders', e.target.checked)}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage purchase orders')}
              </Body1>
            }
            subTitle={t('Create, edit, and receive purchase orders.')}
          /> */}
          <SwitchChangerLongType
            checked={props.manageProducts}
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageProducts: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                manageProducts: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage products')}
                </Body1>
              </>
            }
            subTitle={t(
              'Create, change, delete products. Allows manual inventory changes. Not required to add products during checkout.'
            )}
          />
          <SwitchChangerLongType
            checked={props.managePurchaseOrders}
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                managePurchaseOrders: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                managePurchaseOrders: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage purchase orders')}
                </Body1>
              </>
            }
            subTitle={t('Create, edit, and receive purchase orders.')}
          />
        </Box>
      )}
    </Box>
  );
};

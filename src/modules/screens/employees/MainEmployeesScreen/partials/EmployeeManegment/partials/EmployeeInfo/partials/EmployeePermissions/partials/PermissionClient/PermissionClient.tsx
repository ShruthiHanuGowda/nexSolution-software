import { Box, Subtitle2 } from '@flyksoft/design';
import { Body1 } from '@flyksoft/modules/screens/services/MainServicesScreen/dataDisplay';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionClient = ({
  props,
  employee
}: {
  props: {
    accessContactDetails: boolean;
    viewClientLastNames: boolean
  },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const [toggleSelect, setToggleSelect] = useState(false);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);

  // Effect to update the main toggle based on individual permissions
  useEffect(() => {
    const anyPermissionOn = props.accessContactDetails || props.viewClientLastNames;
    setToggleSelect(anyPermissionOn);
  }, [props.accessContactDetails, props.viewClientLastNames]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;

    // Update all permissions based on the main toggle
    const updatedPermissions = {
      accessContactDetails: newToggleSelect,
      viewClientLastNames: newToggleSelect, // Assuming this permission also exists
    };

    // Update the state and API with the new permissions
    setEmployeePermission((prevState) => ({
      ...prevState,
      ...updatedPermissions,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      ...updatedPermissions,
    });

    // Update the main toggle state
    setToggleSelect(newToggleSelect);
  };

  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: { lg: 2, xs: 1 },
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Client')}</Subtitle2>
        <SwitchChangerLongType
          checked={toggleSelect}
          onChange={handleAllPermission}
          label={""}
          subTitle={""}
        />
        <KeyboardArrowDownIcon style={{ cursor: 'pointer' }} onClick={() => setDropDown(!dropDown)} />
      </div>
      {dropDown &&
        <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          {/* <SwitchChangerLongType
            checked={props.accessContactDetails}
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessContactDetails: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                accessContactDetails: newChecked,
              });
            }}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can access client’s contact details')}
              </Body1>
            }
            subTitle={t(
              'Disable this permission to hide any client contact details (i.e. phone number, email address) from this employee.'
            )}
          />
          <SwitchChangerLongType
            checked={props.viewClientLastNames}
            onChange={(e) => {
              const newChecked = e.target.checked;
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewClientLastNames: newChecked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewClientLastNames: newChecked,
              });
            }}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view client last names')}
              </Body1>
            }
            subTitle={t('This permission allows the employee to view the last names of clients.')}
          /> */}
          <SwitchChangerLongType
            checked={props.accessContactDetails}
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                accessContactDetails: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                accessContactDetails: e.target.checked,
              })

            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can access client’s contact details')}{' '}
                </Body1>
              </>
            }
            subTitle={t(
              'Disable this permission to hide any client contact details (i.e. phone number, email address) from this employee.'
            )}
          />
        </Box>
      }
    </Box>
  );
};

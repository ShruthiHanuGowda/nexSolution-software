import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { employeePermissionsAtom } from '../..';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

export const PermissionsService = (
  { props, employee }: {
    props: {
      bookAndChangeOwnAppointments: boolean;
      bookAndOtherPeoplesAppointments: boolean;
      changeStatusOfAppointments: boolean;
      createAndChangeOwnTimeBlocks: boolean;
      createAndChangePeoplesTimeBlocks: boolean;
      manageWaitlist: boolean;
      viewOtherPeoplesCalendar: boolean;
    },
    employee: string
  }
) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();
  const [dropDown, setDropDown] = useState(false);
  const [toggleSelect, setToggleSelect] = useState(false);

  // Effect to set the main toggle state based on individual permissions
  // useEffect(() => {
  //   const calendarPermissions = [
  //     'changeStatusOfAppointments',
  //     'bookAndChangeOwnAppointments',
  //     'viewOtherPeoplesCalendar',
  //     'bookAndOtherPeoplesAppointments',
  //     'createAndChangeOwnTimeBlocks',
  //     'createAndChangePeoplesTimeBlocks',
  //     'manageWaitlist',
  //   ];

  //   const anyPermissionOn = calendarPermissions.some(permission => employeePermissions[permission]);
  //   setToggleSelect(anyPermissionOn); // Set the main toggle to true if any individual permission is true
  // }, [employeePermissions]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect; // Toggle the main switch

    // Define an array of the keys for the relevant calendar permissions
    // const calendarPermissions = [
    //   'changeStatusOfAppointments',
    //   'bookAndChangeOwnAppointments',
    //   'viewOtherPeoplesCalendar',
    //   'bookAndOtherPeoplesAppointments',
    //   'createAndChangeOwnTimeBlocks',
    //   'createAndChangePeoplesTimeBlocks',
    //   'manageWaitlist',
    // ];

    // // Create updated permissions object based on the new toggle state
    // const updatedPermissions = calendarPermissions.reduce((acc, permission) => {
    //   acc[permission] = newToggleSelect; // Set all calendar permissions to the new toggle state
    //   return acc;
    // }, {});

    // // Update employee permissions in local state and the backend
    // setEmployeePermission((prevState) => ({
    //   ...prevState,
    //   ...updatedPermissions,
    // }));

    // updateEmployeePermissions({
    //   ...employeePermissions,
    //   ...updatedPermissions,
    // });

    // Update the toggle state
    setToggleSelect(newToggleSelect);
  };

  const handleIndividualPermissionChange = (permission: string, value: boolean) => {
    setEmployeePermission((prevState) => ({
      ...prevState,
      [permission]: value,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      [permission]: value,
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
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Services')}</Subtitle2>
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
            onChange={(e) => handleIndividualPermissionChange('changeStatusOfAppointments', e.target.checked)}
            checked={props.changeStatusOfAppointments}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change status of appointments')}
              </Body1>
            }
            subTitle={t('Confirm/unconfirm appointments. check in customers, etc. Does not allow cancelling of appointment.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('bookAndChangeOwnAppointments', e.target.checked)}
            checked={props.bookAndChangeOwnAppointments}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can book and change own appointments')}
              </Body1>
            }
            subTitle={t('Book, change, and cancel appointments on their own calendar.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('viewOtherPeoplesCalendar', e.target.checked)}
            checked={props.viewOtherPeoplesCalendar}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view other people’s Calendar')}
              </Body1>
            }
            subTitle={t('Viewing only. Does not allow Changing appointments or time blocks on other people’s calendar.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('bookAndOtherPeoplesAppointments', e.target.checked)}
            checked={props.bookAndOtherPeoplesAppointments}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can book and other people’s appointments')}
              </Body1>
            }
            subTitle={t('Book, change, and cancel appointments where another employee is assigned.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('createAndChangeOwnTimeBlocks', e.target.checked)}
            checked={props.createAndChangeOwnTimeBlocks}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change own time blocks')}
              </Body1>
            }
            subTitle={t('Add, change, and remove time blocks on other own calendar.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('createAndChangePeoplesTimeBlocks', e.target.checked)}
            checked={props.createAndChangePeoplesTimeBlocks}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change People’s time blocks')}
              </Body1>
            }
            subTitle={t('Add, change, and remove time blocks on other people’s calendar.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('manageWaitlist', e.target.checked)}
            checked={props.manageWaitlist}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage waitlist')}
              </Body1>
            }
            subTitle={t('Add, change, and remove waitlist entries.')}
          /> */}

          {/* <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => {
              //   return {
              //     ...prevState,
              //     changeStatusOfAppointments:
              //       e.target.checked,
              //   };
              // });
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   changeStatusOfAppointments:
              //     e.target.checked,
              // });

            }}
            checked={props.changeStatusOfAppointments}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can add services')}
                </Body1>
              </>
            }
            subTitle={t(
              'Can add services'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   bookAndChangeOwnAppointments:
              //     e.target.checked,
              // }));

              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   bookAndChangeOwnAppointments:
              //     e.target.checked,
              // });
            }}
            checked={props.bookAndChangeOwnAppointments}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can edit services')}
                </Body1>
              </>
            }
            subTitle={t(
              'Can edit services'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            checked={props.viewOtherPeoplesCalendar}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can delete service')}
                </Body1>
              </>
            }
            subTitle={t(
              'Can delete service'
            )}
          /> */}

          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can Add Services')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to add services'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can Edit Services Details')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to edit services'
            )}
          />

          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can delete Services')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to delete services'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage location')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to manage location (branches) Service'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage Employee')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to manage employee for each Services'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage Resources')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to manage resources'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage Customization')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to manage Customization'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              console.log("e", e)
              // setEmployeePermission((prevState) => ({
              //   ...prevState,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // }));
              // updateEmployeePermissions({
              //   ...employeePermissions,
              //   viewOtherPeoplesCalendar: e.target.checked,
              // });
            }}
            // checked={props.viewOtherPeoplesCalendar}
            checked={false}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage OnlineBooking')}
                </Body1>
              </>
            }
            subTitle={t(
              'allows you to manage OnlineBooking'
            )}
          />

          {/* old code */}
          {/* <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                bookAndOtherPeoplesAppointments:
                  e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                bookAndOtherPeoplesAppointments:
                  e.target.checked,
              });
            }}
            checked={props.bookAndOtherPeoplesAppointments}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can book and other people’s appointments')}
                </Body1>
              </>
            }
            subTitle={t(
              'Book, change, and cancel appointments where another employee is assigned.'
            )}
          />

          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                createAndChangeOwnTimeBlocks:
                  e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                createAndChangeOwnTimeBlocks:
                  e.target.checked,
              });
            }}
            checked={props.createAndChangeOwnTimeBlocks}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can create and change own time blocks')}
                </Body1>
              </>
            }
            subTitle={t(
              'Add, change, and remove time blocks on other own calendar.'
            )}
          />

          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                createAndChangePeoplesTimeBlocks:
                  e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                createAndChangePeoplesTimeBlocks:
                  e.target.checked,
              });
            }}
            checked={props.createAndChangePeoplesTimeBlocks}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can create and change People’s time blocks')}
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
                manageWaitlist: e.target.checked,
              }));
              updateEmployeePermissions({ ...employeePermissions, manageWaitlist: e.target.checked });
            }}
            checked={props.manageWaitlist}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage waitlist')}
                </Body1>
              </>
            }
            subTitle={t('Add, change, and remove waitlist entries.')}
          /> */}
        </Box>
      )}
    </Box>
  );
};

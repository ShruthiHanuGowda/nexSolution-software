import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { OnlineBookingSidebar } from '../OnlineBookingSidebar/OnlineBookingSidebar';
import { useTheme } from '@mui/system';
import { SwitchInfoChanger } from '@flyksoft/modules/Components/SwitchInfoChanger/SwitchInfoChanger';
import { EmployeeAssignment } from './partials/EmployeeAssignment/EmployeeAssignment';

interface IEmployeeInfo {
  randomizeOrder: boolean;
  showGenderOption: boolean;
  showAnyoneOption: boolean;
}

export const EmployeeSection = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [employeeInfo, setEmployeeInfo] = useState<IEmployeeInfo>({
    randomizeOrder: false,
    showGenderOption: false,
    showAnyoneOption: false,
  });
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <OnlineBookingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Employee Selection
            </Body2>
            <Body2 mt={2} fontSize={16} fontWeight={600} sx={{
              color: '#808080'
            }}>
              Adjust employee selection options in online booking.
            </Body2>
          </Grid>
          <Grid item>
            <SwitchInfoChanger
              title={"Randomize employee order"}
              subTitle='When enabled, the order that employee members appear on the employee
selection screen of online booking will be randomized.'
              checked={employeeInfo.randomizeOrder}
              onChange={() => setEmployeeInfo((prevState) => ({ ...prevState, randomizeOrder: !employeeInfo.randomizeOrder }))}
            />
            <SwitchInfoChanger
              title={"Show gender options"}
              subTitle='When enabled, customers will have the option to select “Female Only” or
“Male Only” on the employee selection screen of online booking.'
              checked={employeeInfo.showGenderOption}
              onChange={() => setEmployeeInfo((prevState) => ({ ...prevState, showGenderOption: !employeeInfo.showGenderOption }))}
            />
            <SwitchInfoChanger
              title={"Show 'Anyone' option"}
              subTitle='When enabled, an "Anyone" option will appear on the employee selection
screen of online booking.'
              checked={employeeInfo.showAnyoneOption}
              onChange={() => setEmployeeInfo((prevState) => ({ ...prevState, showAnyoneOption: !employeeInfo.showAnyoneOption }))}
            />
          </Grid>
          <Grid item>
            <EmployeeAssignment />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

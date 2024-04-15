import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import {
  Grid
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

interface IEmployeeAssigns {
  name: string;
  enabled: boolean;
}


export const EmployeeAssignment = () => {
  const theme = useTheme();
  const [employeeAssigns, setEmployeeAssigns] = useState<IEmployeeAssigns[]>([
    { name: 'Services', enabled: false },
    { name: 'Products', enabled: false },
    { name: 'GiftCards', enabled: false },
    { name: 'Packages', enabled: false },
  ]);

  return (
    <Grid
      item
      p={2}
      mb={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Require Employee Assignments
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          This setting makes employee assignments mandatory for certain types of
          sale items on every checkout. It can be helpful to reduce potential mistakes.
        </Body2>
      </Grid>
      <Grid item>
        <Body2 mt={3} sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Require Employee Assignments for:
        </Body2>
      </Grid>
      <Grid container direction="column">
        {
          employeeAssigns.map((emp) => {
            return (
              <Grid item mt={3}>
                <FormControlLabel
                  sx={{
                    marginTop: ' .5rem',
                    '& .MuiTypography-root': {
                      fontSize: '14px',
                      fontWeight: 500,
                    },
                  }}
                  control={
                    <Switch
                      defaultChecked={true}
                      sx={{ mr: 2 }}
                      size='medium'
                      checked={emp.enabled}
                      onChange={() => setEmployeeAssigns((prevState) => {
                        return prevState.map((pre) => {
                          if (pre.name === emp.name) {
                            return { ...pre, enabled: !pre.enabled }
                          } else {
                            return pre
                          }
                        })
                      })}
                    />
                  }
                  label={emp.name}
                />
              </Grid>
            )
          })
        }
      </Grid>
    </Grid>
  )
} 
import { InfoGetter } from "./partials/InfoGetter/InfoGetter"
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from "@flyksoft/design/components";
import { Approval } from "./partials/Approval/Approval";
import { ROUTES } from "@flyksoft/routes/router";
import { useNavigate } from "react-router";

export const TimeClockApproval = () => {
  const navigate = useNavigate();
  return (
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
        height: '100%',
        justifyContent: {
          xs: 'center',
          lg: 'start',
        },
        alignItems: 'center',
      }}
    >
      <Grid item lg={12} sx={{ display: 'flex', flexDirection: "column", justifyContent: 'start', alignItems: 'center' }}>
        <Box>
          <Box>
            <Approval onClick={() => navigate(ROUTES.SETTING_TIME_CLOCK_CHECK_IN.main.href)} />
          </Box>
          <Body2 sx={{
            color: '#5546A0',
            borderBottom: '1px solid #5546A0',
            textAlign: 'start',
            display: 'inline-block',
            cursor: 'pointer'
          }}
            mt={2}
          >
            Manage Time Cards
          </Body2>
        </Box>
      </Grid>
    </Grid >
  )
}
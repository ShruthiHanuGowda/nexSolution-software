import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { ArrowDown } from '@flyksoft/icons/svg';

export const When = () => {
  const theme = useTheme()

  return (
    <Grid mt={2} item sx={{
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: '700px',
      [theme.breakpoints.down('sm')]: {
        width: 'auto',
      },
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between'
    }}
      p={2}>
      <Body2 fontWeight={500} fontSize={16}>
        2 days before the appointment
      </Body2>
      <Box>
        <ArrowDown />
      </Box>
    </Grid>
  )
}
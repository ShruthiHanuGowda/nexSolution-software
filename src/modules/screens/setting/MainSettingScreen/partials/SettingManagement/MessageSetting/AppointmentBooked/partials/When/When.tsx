import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
  Select,
  MenuItem
} from '@flyksoft/design/components';

export const When = () => {
  const theme = useTheme()

  return (
    <Grid mt={2} item p={2} sx={{ width: '715px' }}>
      <Select
        defaultValue='somethinghere'
        fullWidth
      >
        {[
          { value: 'somethinghere', lable: 'somethinghere' },
          { value: 'somethinghere2', lable: 'somethinghere2' },
        ].map((i) => (
          <MenuItem value={i.value}>{i.lable}</MenuItem>
        ))}
      </Select>
    </Grid>
  )
}
import {
  Grid,
  Select,
  MenuItem
} from '@flyksoft/design/components';
export const When = () => {
  return (
    <Grid item p={2} sx={{ width: '715px' }}>
      <Select
        defaultValue='Same day as appointment (~3 hours before)'
        fullWidth
      >
        {[
          { value: 'Same day as appointment (~3 hours before)', lable: 'Same day as appointment (~3 hours before)' },
          { value: '1 days before the appointment', lable: '1 days before the appointment' },
          { value: '2 days before the appointment', lable: '2 days before the appointment' },
          { value: '3 days before the appointment', lable: '3 days before the appointment' },
          { value: '4 days before the appointment', lable: '4 days before the appointment' },
        ].map((i) => (
          <MenuItem value={i.value}>{i.lable}</MenuItem>
        ))}
      </Select>
    </Grid>
  )
}
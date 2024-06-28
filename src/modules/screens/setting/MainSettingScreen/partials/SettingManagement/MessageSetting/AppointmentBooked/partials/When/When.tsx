import {
  Grid,
  MenuItem,
  Select
} from '@flyksoft/design/components';
import { Dispatch, FC, SetStateAction } from 'react';
export const When: FC<{ categorySelect: string; setcategorySelect: Dispatch<SetStateAction<string>>; rest?: any }> = ({ setcategorySelect, categorySelect, rest }) => {


  return (
    <Grid item p={2} sx={{ width: '715px', ...rest }}>
      <Select
        defaultValue='Same day as appointment (~3 hours before)'
        fullWidth
        onChange={(e) => {

          if (String(e) === 'Same day as appointment (~3 hours before)') {
            setcategorySelect('0')
          } else if (String(e) === '1 days before the appointment') {
            setcategorySelect('1')

          } else if (String(e) === '2 days before the appointment') {
            setcategorySelect('2')

          } else if (String(e) === '3 days before the appointment') {
            setcategorySelect('3')
          } else if (String(e) === '4 days before the appointment') {
            setcategorySelect('4')

          }
        }}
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
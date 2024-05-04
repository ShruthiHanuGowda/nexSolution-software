import { FunctionComponent, useRef, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';

import { Body2, Button, Grid } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';

import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';
interface Props {}

export const Filter: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
  const [date, setDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef();

  return (
    <Grid
      container
      p={2}
      lg={12}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: 'fit-content',
      }}
      direction='row'
      mt={4}
      mb={2}
      gap={2}
    >
      <Grid lg={4} sx={{ minWidth: '250px' }}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: 13,
          }}
          mb={1}
        >
          Date
        </Body2>
        <Select
          onChange={(value) => {
            setDate(value);
          }}
          defaultValue='Today(Apr 3, 2024)'
          fullWidth
        >
          {[
            { value: 'Today(Apr 3, 2024)', lable: 'Today(Apr 3, 2024)' },
            {
              value: 'Yesterday(Apr 2, 2024)',
              lable: 'Yesterday(Apr 2, 2024)',
            },
            {
              value: 'Custom Time Period',
              lable: 'Custom Time Period',
            },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        {date === 'Custom Time Period' && (
          <DateMenu handleClose={() => setShowFilter(false)} boxRef={boxRef} />
        )}
      </Grid>
      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <Button variant='contained' size='small'>
          Generate
        </Button>
      </Grid>
      <Grid lg={0.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
      </Grid>
    </Grid>
  );
};

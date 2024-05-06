import { FunctionComponent, useEffect, useRef, useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';

import { Body2, Box, Button, Grid } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';

import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';

interface Props {}

const EMPLOYEES = [
  'Saniya-V',
  'Maria-Ela',
  'Tini-Mose',
  'Tina-Sam',
  'Pooya-Dehghan',
];

export const Filter: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
  const [date, setDate] = useState('');
  const [info, setInfo] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef();
  const handleChangeEmployee = (event: SelectChangeEvent<string>) => {
    const value = event;
    setInfo((prevState) =>
      typeof value === 'string' ? value.split(',') : value
    );
  };
  useEffect(() => {
    if (date === 'Custom Time Period') {
      setShowFilter(true);
    }
  }, [date]);
  return (
    <Grid
      container
      p={2}
      pb={0}
      lg={12}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      direction='row'
      mt={4}
      mb={2}
      gap={2}
    >
      <Grid lg={3}>
        <Box sx={{ width: '100%' }} ref={boxRef}>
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
          {date === 'Custom Time Period' && showFilter && (
            <DateMenu
              handleClose={() => {
                console.log('show fileter canceled call');
                setShowFilter(false);
              }}
              boxRef={boxRef}
              menueId='this is first id'
            />
          )}
        </Box>
      </Grid>
      <Grid lg={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: 13,
          }}
          mb={1}
        >
          Employee
        </Body2>
        <Select
          value={info}
          defaultValue='Select markup tools'
          fullWidth
          onChange={handleChangeEmployee}
          name='branch'
          multiple
        >
          {EMPLOYEES.map((employee) => (
            <MenuItem key={employee} value={employee} sx={{ py: 0 }}>
              <Checkbox checked={info.indexOf(employee) > -1} />
              <ListItemText primary={employee} />
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid lg={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: 13,
          }}
          mb={1}
        >
          Customer
        </Body2>
        <Select
          onChange={(value) => {
            setDate(value);
          }}
          defaultValue='All Customer'
          fullWidth
        >
          {[
            { value: 'All Customer', lable: 'All Customer' },
            {
              value: 'Customer1',
              lable: 'Customer1',
            },
            {
              value: 'Customer2',
              lable: 'Customer2',
            },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid lg={2}>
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

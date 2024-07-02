import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useRef,
  useState,
} from 'react';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/system';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { salesReportApiRequest } from 'apis/Report/ReportApi';
import dayjs from 'dayjs';

import { Body2, Box, Button, Grid, IconButton } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';
import { FilterSvg } from '@flyksoft/icons/svg';

import { DateMenu } from './DateMenu';
interface Props {
  showDrawer: () => void;
  setFilerVAlue: Dispatch<SetStateAction<salesReportApiRequest>>;
  filterValue: salesReportApiRequest;
}

export const Filter: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
  const [info, setInfo] = useState<string[]>([]);
  const [infoName, setInfoName] = useState<string[]>([]);
  const [date, setDate] = useState(
    String(dayjs(new Date()).format('YYYY-MM-DD'))
  );
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const { data: employees, isLoading, isError } = useGetEmployees('', false);
  const boxRef = useRef();
  const [changeDate, setChangedate] = useState(false);
  const datePicker = useRef<HTMLDivElement | null>(null);
  const handleChangeEmployee = (event: string[]) => {
    console.log({ event });
    setInfo(event);
    let name: any[] = [];
    event.map((id) => {
      // console.log("dddddd:", id, employees?.results, employees?.results.find(item => item.name === id));
      name = [...name, employees?.results.find((item) => item.name === id)?.id];
    });
    setInfoName(name);
  };

  return (
    <Grid
      container
      p={2}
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
      <Grid lg={4}>
        <Box ref={boxRef}>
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
            onChange={(value: any) => {
              setDate(value);
            }}
            ref={datePicker}
            value={date}
            fullWidth
          >
            {[
              {
                value: `${dayjs(new Date()).format('YYYY-MM-DD')}`,
                lable: `Today(${dayjs(new Date()).format('DD-MM-YYYY')})`,
              },

              {
                value: `${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('YYYY-MM-DD')}`,
                lable: `Yesterday(${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('DD-MM-YYYY')})`,
              },

              {
                // value: `${(startDate !== '' && endDate !== '') ? 'Custom Time : ' + String(dayjs(startDate).format('YYYY-MM-DD') + ' to ' + dayjs(endDate).format('YYYY-MM-DD')) : 'Custom Time Period'}`,
                lable: 'Custom Time Period',
                value: 'Custom Time Period',
              },
            ].map((i) => (
              <MenuItem
                value={i.value}
                onClick={() => {
                  i.value.startsWith('Custom Time') && setShowFilter(true);
                }}
              >
                {i.lable}
              </MenuItem>
            ))}
          </Select>
          <Typography variant='caption' color='initial'>
            {date.startsWith('Custom Time') &&
              'Custom Time : ' +
                String(
                  dayjs(startDate).format('YYYY-MM-DD') +
                    ' to ' +
                    dayjs(endDate).format('YYYY-MM-DD')
                )}
          </Typography>
          {showFilter && (
            <DateMenu
              handleClose={() => {
                setShowFilter(false);
              }}
              boxRef={boxRef}
              menueId='my secondary id'
              startDate={startDate}
              handleStartDate={(val) => setStartDate(val)}
              endData={endDate}
              handleEndData={(val) => setEndDate(val)}
            />
          )}
        </Box>
      </Grid>
      <Grid lg={4}>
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
          sx={{ width: '80%' }}
          onChange={(e: any) => {
            handleChangeEmployee(e);
          }}
          name='branch'
          multiple
          placeholder='select Employee'
        >
          {employees?.results?.map((employee) => (
            <MenuItem key={employee.id} value={employee.name} sx={{ py: 0 }}>
              <Checkbox checked={info.indexOf(employee.name) > -1} />
              <ListItemText primary={employee.name} />
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <Button
          variant='contained'
          size='small'
          onClick={() => {
            props.setFilerVAlue({
              ...props.filterValue,
              employees: infoName,
              startDate: date.startsWith('Custom Time') ? startDate : date,
              endDate: date.startsWith('Custom Time') ? endDate : null,
            });
          }}
        >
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
        <IconButton
          onClick={() => props.showDrawer()}
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
      </Grid>
    </Grid>
  );
};

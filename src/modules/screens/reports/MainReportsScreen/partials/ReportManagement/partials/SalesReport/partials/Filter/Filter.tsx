import { Select as Select2 } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { salesReportApiRequest } from 'apis/Report/ReportApi';
import dayjs from 'dayjs';
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useRef,
  useState
} from 'react';
import { useTranslation } from 'react-i18next';

import {
  Body2,
  Box,
  Button,
  Grid,
  IconButton,
  MenuItem,
  Select,
} from '@flyksoft/design';
import { FilterSvg } from '@flyksoft/icons/svg';
import { DateMenu } from './DateMenu';
interface Props {
  showDrawer: () => void;
  setFilerVAlue: Dispatch<SetStateAction<salesReportApiRequest>>;
  filterValue: salesReportApiRequest;
}

export const Filter: FunctionComponent<Props> = (props) => {
  const [info, setInfo] = useState<string[]>([]);
  const [infoName, setInfoName] = useState<string[]>([]);
  const [date, setDate] = useState<{
    startDate: any;
    endDate: string | null;
  }>({
    startDate: "",
    endDate: null,
  });
  // const [startDate, setStartDate] = useState(String(dayjs(new Date()).format('YYYY-MM-DD')));
  // const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const { data: employees, isLoading, isError } = useGetEmployees('', false);
  const boxRef = useRef();
  const { t } = useTranslation();
  const datePicker = useRef<HTMLDivElement | null>(null);

  const handleChangeEmployee = (event: string[]) => {
    setInfo(event);
    let name: any[] = [];
    event.map((id) => {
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
            {t('Date')}
          </Body2>

          <Select2
            onChange={(value: any) => {
              // alert(value)
              setDate({ startDate: value.target.value, endDate: null });
            }}
            // placeholder='select Date'
            ref={datePicker}
            value={date.startDate ? `${date.startDate}${date.endDate && date.endDate}` : 'Select Date'}
            fullWidth
            sx={{ minWidth: '100px' }}
          >
            <MenuItem value="Select Date" disabled>
              {t('Select Date')}  {/* Placeholder text */}
            </MenuItem>
            <MenuItem
              sx={{ display: 'none' }}
              value={date.startDate + date.endDate}
            >{`${String(dayjs(date.startDate).format('YYYY-MM-DD')) + String(date.endDate ? ' to ' + dayjs(date.endDate).format('YYYY-MM-DD') : '')}`}</MenuItem>

            {[
              {
                value: `${String(dayjs(new Date()).format('YYYY-MM-DD'))}`,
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
          </Select2>

          {showFilter && (
            <DateMenu
              handleClose={() => {
                setShowFilter(false);
              }}
              boxRef={boxRef}
              menueId='my secondary id'
              startDate={date.startDate}
              handleStartDate={(val) => {
                setDate({ ...date, startDate: val });
              }}
              endData={date.endDate ? date.endDate : ''}
              handleEndData={(val) => {
                setDate({ ...date, endDate: val });
                setShowFilter(false);
              }}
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
          {t('Employee')}
        </Body2>
        <Select
          value={info}
          // defaultValue='Select markup tools'
          sx={{ width: '80%' }}
          onChange={(e: any) => {
            if (e[e.length - 1] !== 'selectAll') handleChangeEmployee(e);
          }}
          name='branch'
          multiple
          placeholder='Select Employee'
          // label='select Employee'
          showLabel
          totalselect={employees?.results.length}
        >
          {/* <MenuItem key={''} value={''} sx={{ py: 0 }} selected >
              <Checkbox  />
              <ListItemText primary={"select Employee"} />
            </MenuItem> */}
          <MenuItem key={'select all'} value={'selectAll'} sx={{ py: 0 }}>
            <Button
              variant='text'
              size='small'
              onClick={(e) => {
                // e.stopPropagation();
                // e.preventDefault();
                employees &&
                  handleChangeEmployee(
                    employees?.results.map((item) => item.name)
                  );
              }}
            >
              <ListItemText
                primary={`${employees && info.length >= employees?.results.length ? 'Clear Select All' : 'Select All'}`}
              />
            </Button>
          </MenuItem>
          {employees &&
            employees?.results.length > 0 &&
            employees?.results?.map((employee) => (
              <MenuItem key={employee.id} value={employee.name} sx={{ py: 0 }}>
                <Checkbox checked={info && info.indexOf(employee.name) > -1} />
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
              startDate: date.startDate,
              endDate: date.endDate,
            });
          }}
        >
          {t('Generate')}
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

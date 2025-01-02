import { Body2, MenuItem } from '@flyksoft/design/components';
import { Grid, IconButton } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { DownloadSvg, FilterSvg } from '@flyksoft/icons/svg';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { styled } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetEmployeePayRoll, useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
import TableSimple from './partials/PayrollTable/PayrollTable';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const PayrollHome = () => {
  const { t } = useTranslation();
  const { data: employees, refetch } = useGetEmployees('', false);
  const { getPayRoll, isSuccess, data, isLoading } = useGetEmployeePayRoll();
  const [period, setPeriod] = useState({ startDate: "", endDate: "" });
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [personName, setPersonName] = useState<string[]>([]);
  const [employeesObj, setEmployeesObj] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState({
    "includeTips": false,
    "deductProductCost": false,
    "subtractDiscountFromCommission": false
  })

  useEffect(() => {
    let obj = {}
    if (employees) {
      employees?.results.map(item => {
        obj = { ...obj, [item?.id]: item?.name }
      })
      setEmployeesObj(obj)
    }
  }, [employees])

  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  const handleGenerateDate = () => {
    getPayRoll({
      "startDate": period.startDate.split("T")[0],
      "endDate": period.endDate.split("T")[0],
      "employees": personName,
      ...filter
    })
  }

  return (
    <Grid
      container
      sx={{
        backgroundColor: (theme: any) => theme.palette.grey[100],
        flexDirection: 'column',
        borderRadius: (theme: any) => theme.spacing(4.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        width: 'auto',
        overflow: 'auto'
      }}
      m={2}
      pb={40}
      gap={4}
    >
      <Grid
        pt={3}
        px={3}
        container
        lg={12}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Grid container lg={8} direction='row'>
          <Grid item lg={3.5}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Start Time')}
            </Body2>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '8.5px 14px',
                },
              }}

              // value={selectedDate}
              onChange={(date) => {
                setPeriod({ ...period, startDate: date?.toISOString()! });
              }}
              format='YYYY/MM/DD'
            />
          </Grid>
          <Grid lg={3.5} item ml={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('End Time')}
            </Body2>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '8.5px 14px',
                },
              }}

              // value={selectedDate}
              onChange={(date) => {
                setPeriod({ ...period, endDate: date?.toISOString()! });
              }}
              format='YYYY/MM/DD'
            />

          </Grid>
          <Grid lg={3.5} item ml={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >

              {t('Employee')}
            </Body2>
            <Select
              id="demo-multiple-checkbox"
              multiple
              onChange={handleChange}
              value={personName}
              renderValue={(selected) => selected.map(id => employeesObj[id])?.join(', ')}
              placeholder='Saniya, Tina, and 2 others'
              fullWidth
              MenuProps={MenuProps}
            >
              {employees?.results?.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  <Checkbox checked={personName.includes(item.id)} />
                  <ListItemText primary={item.name} />
                </MenuItem>
              ))}
            </Select>
          </Grid>
        </Grid>
        <Grid item lg={4} sx={{ textAlign: 'end' }}>
          <IconButton
            sx={{
              border: (theme: any) => `1px solid #5546A0`,
              borderRadius: '15px',
            }}
          >
            <DownloadSvg />
          </IconButton>
          <IconButton
            onClick={() => setFilterDrawerOpen(true)}
            sx={{
              backgroundColor: (theme) => theme.palette.primary.main,
              boxShadow: (theme) => theme.shadows[13],
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
              p: 1,
              ml: 3,
              borderRadius: '15px',
            }}
          >
            <FilterSvg />
          </IconButton>
        </Grid>
      </Grid>
      <Grid px={3} item lg={2}>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '14px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          onClick={handleGenerateDate}
          loading={isLoading}
          disabled={isLoading}
        >
         Generate Report
        </Button>
      </Grid>
      <Grid
        item
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
        px={3}
      >
        {/* <Body2 fontSize={24} fontWeight={600}>
          Payroll
        </Body2>
        <Body2 mt={4} fontSize={16} fontWeight={600} sx={{
          color: '#808080'
        }}>
          Generate a report to see payroll totals, detailed breakdowns by
          day, and make pay adjustments.
        </Body2> */}
        <TableSimple data={data?.results} />
      </Grid>
      <FilterDrawer
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(!filterDrawerOpen)}
        value={filter}
        handleAdd={(data) => setFilter(data)}
      />
    </Grid>
  );
};
export default PayrollHome;
const StyledDatePicker = styled(DatePicker)({
  '& .MuiButtonBase-root': {
    border: 0,
    boxShadow: 'unset',
  },
});
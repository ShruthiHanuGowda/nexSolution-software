import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { LineChart } from '@mui/x-charts';

import { Box, H5, MenuItem, Select, Subtitle3 } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';

const data = [700, 200, 300, 900, 600, 650, 300, 0, 0];
const xData = [
  'Nov,5 ',
  'Nov,6 ',
  'Nov,7 ',
  'Nov,8 ',
  'Nov,9 ',
  'Nov,10 ',
  'Nov,11 ',
  'Nov,12 ',
  'Nov,12 ',
];
export const DashboardSalesGraph = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { xs: 1.5, lg: 2 },
        pr: { xs: 1.5, lg: 8 },
        pt: { xs: 1.5, lg: 4 },
      }}
    >
      <H5
        sx={{
          pb: 2,
        }}
      >
        Sales Graph
      </H5>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 3,
        }}
      >
        <Select
          IconComponent={ArrowDropDownIcon}
          defaultValue={'Week'}
          sx={{
            borderRadius: (theme) => theme.spacing(1),
            height: '32px',
            minWidth: '98px',
            px: 2,
            py: 1,
            boxShadow: (theme) => theme.shadows[11],
            backgroundColor: (theme) => theme.palette.grey[50],
            '.MuiOutlinedInput-notchedOutline': {
              border: (theme) => `1px solid ${theme.palette.grey[300]}`,
            },
          }}
        >
          {[
            {
              value: 'Week',
              label: 'Week',
            },
            {
              value: 'Week',
              label: 'Week',
            },
          ].map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Subtitle3 sx={{ fontFamily: 'Quicksand' }}>Appointment: 5</Subtitle3>
          <Subtitle3 sx={{ fontFamily: 'Quicksand' }}>
            Appointment Value: 137.9 AED
          </Subtitle3>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 4 }}>
        <ArrowLeft />
        <Subtitle3>5 Nov- 11 Nov 2023</Subtitle3>
        <ArrowRight />
      </Box>

      <LineChart
        sx={{
          '& .MuiAreaElement-series-dash-chart': {
            fill: "url('#myGradient')",
          },
          '& .MuiLineElement-root': {
            stroke: (theme) => theme.palette.secondary.main,
          },
          '& .MuiHighlightElement-root': {
            fill: (theme) => theme.palette.common.white,
            stroke: (theme) => theme.palette.secondary.main,
            height: '20px',
            r: '9px',
            strokeWidth: ' 3px',
          },
        }}
        yAxis={[{ data }]}
        xAxis={[{ data: xData, scaleType: 'point' }]}
        series={[
          {
            data,
            showMark: false,
            area: true,
            curve: 'linear',
            id: 'dash-chart',
          },
        ]}
        height={300}
        margin={{ top: 10, bottom: 20 }}
      >
        <defs>
          <linearGradient id='myGradient' gradientTransform='rotate(90)'>
            <stop stop-color='#E85F8B' />
            <stop offset='1' stop-color='#FB90B0' stop-opacity='0' />
          </linearGradient>
        </defs>
      </LineChart>
    </Box>
  );
};

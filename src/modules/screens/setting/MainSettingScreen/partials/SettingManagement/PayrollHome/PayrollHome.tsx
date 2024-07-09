import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Body2, MenuItem, Select } from '@flyksoft/design/components';
import { Grid, IconButton } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { DownloadSvg, FilterSvg } from '@flyksoft/icons/svg';

import { FilterDrawer } from './partials/FilterDrawer/FilterDrawer';
import { TableSimple } from './partials/PayrollTable/PayrollTable';
export const PayrollHome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [belling, setBelling] = useState('today');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  return (
    <Grid
      container
      sx={{
        backgroundColor: (theme: any) => theme.palette.grey[100],
        flexDirection: 'column',
        borderRadius: (theme: any) => theme.spacing(4.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        width: 'auto',
      }}
      m={2}
      pb={40}
      gap={4}
    >
      <Grid
        p={3}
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
              mb={2}
            >
              {t('Time Period')}
            </Body2>
            <Select
              onChange={(value) => {
                setBelling(value);
              }}
              defaultValue='Every month'
              fullWidth
            >
              {[
                { value: 'Every month', lable: t('Every month') },
                { value: 'Every quarterly', lable: t('Every quarterly') },
                { value: 'Every yearly', lable: t('Every yearly') },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid lg={3.5} item ml={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              &nbsp;
            </Body2>
            <Select
              onChange={(value) => {
                setBelling(value);
              }}
              defaultValue='Beautiful Minds Salon'
              fullWidth
            >
              {[
                { value: 'Every month', lable: t('Every month') },
                { value: 'Every quarterly', lable: t('Every quarterly') },
                { value: 'Every yearly', lable: t('Every yearly') },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid lg={3.5} item ml={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              {t('Employee')}
            </Body2>
            <Select
              onChange={(value) => {
                setBelling(value);
              }}
              defaultValue='Saniya, Tina, and 2 others'
              fullWidth
            >
              {[
                { value: 'Every month', lable: t('Every month') },
                { value: 'Every quarterly', lable: t('Every quarterly') },
                { value: 'Every yearly', lable: t('Every yearly') },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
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
          onClick={() => console.log('hi there')}
        >
          {t('Generate report')}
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
        <TableSimple />
      </Grid>
      <FilterDrawer
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(!filterDrawerOpen)}
      />
    </Grid>
  );
};

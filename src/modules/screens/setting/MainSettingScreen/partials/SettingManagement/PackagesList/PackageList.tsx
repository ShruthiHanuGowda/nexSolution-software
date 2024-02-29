import { Grid, Box } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';
import { AddColoredSvg } from '@flyksoft/icons/svg/common/AddColoredSvg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';
import { AddFolder } from '@flyksoft/icons/svg/common/AddFolder';
import { TableSimple } from '@flyksoft/modules/Components/TableSimple/TableSimple';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { IconButton } from '@flyksoft/design/components/importer';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';

const TABLE_HEADERS = [
  'ID',
  'Date',
  'Package Name',
  'Customer',
  'Status',
  'Price',
];

const TABLE_ROWS = [
  {
    ID: '1',
    Date: '2/22/2024',
    PackageName: 'Manual pc1',
    Customer: 'Martin Peter',
    Status: 'Completed',
    Price: 'AED 200.00',
  },
];

export const PackageList = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <SideBar>
              <Grid container p={2} direction='column'>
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
                  startIcon={<AddSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href)
                  }
                >
                  Add Package
                </Button>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 3,
                    fontSize: '14px !important',
                  }}
                  variant='outlined'
                  size='small'
                  fullWidth
                  startIcon={<AddColoredSvg />}
                  onClick={() => console.log('hi')}
                >
                  Manual Package
                </Button>
                <Box
                  mt={2}
                  sx={{ display: 'flex', justifyContent: 'space-around' }}
                  onClick={() => console.log('')}
                >
                  <AddFolder />
                  <Body2 fontWeight={600} fontSize={14}>
                    Christmas Special
                  </Body2>
                </Box>
              </Grid>
            </SideBar>
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12} mb={20}>
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            mb={4}
            ml={4}
            mt={6}
          >
            <Box>
              <InputText
                size='tiny'
                sx={{
                  width: '368px',
                  '& .MuiInputBase-root': {
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }}
                placeholder='Search by name or phone number'
                InputProps={{
                  endAdornment: <SearchSvg />,
                }}
              />
            </Box>
          </Box>
          <TableSimple headers={TABLE_HEADERS} rows={TABLE_ROWS} />
        </Grid>
      </Grid>
    </>
  );
};

import { Grid, Box } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import { TableSimple } from '@flyksoft/modules/Components/TableSimple/TableSimple';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';
import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ROUTES } from '@flyksoft/routes/router';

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
            <PackageSetupSideBar />
          </Grid>
        )}
        <Grid
          sx={{ position: 'relative' }}
          item
          xl={9.5}
          lg={8.5}
          md={9}
          sm={12}
          xs={12}
          pb={45}
        >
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
          <Grid item sx={{ position: 'absolute', bottom: '1.5rem', right :'1.5rem' }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'end',
                backgroundColor: (theme: any) => theme.palette.primary.main,
                borderRadius: (theme: any) => theme.spacing(1),
                cursor : 'pointer'
              }}
              p={1}
              mt={30}
              onClick={() => navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href)}
            >
              <AddSvg />
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

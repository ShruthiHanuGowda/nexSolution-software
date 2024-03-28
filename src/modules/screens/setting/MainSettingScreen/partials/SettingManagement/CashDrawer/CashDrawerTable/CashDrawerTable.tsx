import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import { TableSimple } from './partials/TableSimple/TableSimple';
import { Button } from '@flyksoft/design/components';
import { AddSvg } from '@flyksoft/icons/svg';
import { NewCountDrawer } from './partials/NewCountDrawer/NewCountDrawer';
import { NewPayIn } from './partials/NewPayIn/NewPayIn';
import { NewPayOut } from './partials/NewPayOut/NewPayOut';
import { CurrentCashDrawer } from './partials/CurrentCashDrawer/CurrentCashDrawer';
const TABLE_HEADERS = [
  'Date',
  'Expected',
  'Actual',
  'Difference',
  'Pay-Ins',
  'Pay-Outs',
];

const TABLE_ROWS = [
  {
    Date: 'Current',
    Expected: 'AED 150.00',
    Actual: 'N/A',
    Difference: 'N/A',
    PayIns: 'AED 00.00',
    PayOuts: 'AED 00.00',
  },
];

interface IDrawers {
  newCount: boolean;
  newPayIn: boolean;
  newPayOut: boolean;
}

export const CashDrawerTable = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [drawers, setDrawers] = useState<IDrawers>({
    newCount: false,
    newPayIn: false,
    newPayOut: false,
  })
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
        <Grid
          sx={{ position: 'relative' }}
          item
          xl={12}
          lg={12}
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
              justifyContent: 'start',
            }}
            mb={4}
            ml={4}
            mt={6}
          >
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                p: 0.5,
                py: 1.2,
                mt: 0,
                mb: 2,
                fontSize: '14px !important',
                color: '#808080',
              }}
              variant='contained'
              size='small'
              startIcon={<AddSvg />}
              onClick={() => setDrawers(prevState => ({ ...prevState, newCount: !prevState.newCount }))}
            >
              New Count
            </Button>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(2),
                p: 1.5,
                py: 1.2,
                mt: 0,
                mb: 2,
                ml: 2,
                fontSize: '14px !important',
                color: '#808080',
              }}
              variant='outlined'
              size='small'
              onClick={() => setDrawers(prevState => ({ ...prevState, newPayIn: !prevState.newPayIn }))}
            >
              New Pay-In
            </Button>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(2),
                p: 1.5,
                py: 1.2,
                mt: 0,
                mb: 2,
                fontSize: '14px !important',
                color: '#808080',
              }}
              variant='outlined'
              size='small'
              onClick={() => setDrawers(prevState => ({ ...prevState, newPayOut: !prevState.newPayOut }))}
            >
              New Pay- Out
            </Button>
          </Box>
          <TableSimple headers={TABLE_HEADERS} rows={TABLE_ROWS} />
          <NewCountDrawer open={drawers.newCount} onClose={() => setDrawers(prevState => ({ ...prevState, newCount: !prevState.newCount }))} />
          <NewPayIn open={drawers.newPayIn} onClose={() => setDrawers(prevState => ({ ...prevState, newPayIn: !prevState.newPayIn }))} />
          <NewPayOut open={drawers.newPayOut} onClose={() => setDrawers(prevState => ({ ...prevState, newPayOut: !prevState.newPayOut }))} />
          {/* <NewPayOut open={drawers.newPayOut} onClose={() => setDrawers(prevState => ({ ...prevState, newPayOut: !prevState.newPayOut }))} /> */}
          
        </Grid>
      </Grid>
    </>
  );
};

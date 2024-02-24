import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { ButtonBase } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';
import { Subtitle3 } from '@flyksoft/design';
import {
  Table,
  TableBody,
  TableHead,
  TableCell,
  TableContainer,
  TableRow,
} from '@flyksoft/design/components/importer';
import { Paper } from '@flyksoft/design/components/importer';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

export const Membership = () => {
  const theme = useTheme();

  return (
    <Grid
      container
      m={2}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '90%', // Default width for larger screens
        height: '700px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Grid
        mb={2}
        Item
        sx={{ display: 'flex', justifyContent: 'space-between' }}
      >
        <Box>
          <Body2
            mb={2}
            sx={{ color: '#808080' }}
            fontSize={15}
            fontWeight={500}
          >
            Membership name
          </Body2>
          <Body1 fontSize={20} fontWeight={600}>
            Monthly Nails
          </Body1>
        </Box>
        <ButtonBase onClick={(event) => event.stopPropagation()}>
          <PopupState variant='popover' popupId='demo-popup-menu'>
            {(popupState) => (
              <>
                <ButtonBase
                  {...bindTrigger(popupState)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <MoreDotsSvg color='primary' />
                </ButtonBase>
                <Menu
                  slotProps={{
                    paper: {
                      sx: {
                        border: (theme) =>
                          `1px solid ${theme.palette.grey[400]}`,
                        boxShadow: (theme) => theme.shadows[14],
                        borderRadius: (theme) => theme.spacing(1.2),
                      },
                    },
                  }}
                  {...bindMenu(popupState)}
                >
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={() => console.log('sdf')}
                  >
                    <EditSvg />
                    <Subtitle3>Edit</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={() => console.log('sdf')}
                  >
                    <DeleteSvg />
                    <Subtitle3>Delet</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
      </Grid>
      <Divider />
      <Grid item mt={4}>
        <Box>
          <Body2
            mb={2}
            sx={{ color: '#808080' }}
            fontSize={15}
            fontWeight={500}
          >
            Billing Period
          </Body2>
          <Body1 fontSize={14} fontWeight={600}>
            Every quarterly
          </Body1>
        </Box>
      </Grid>
      <Grid item>
        <Grid Item mt={4}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label='simple table'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Service Group</TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='left'>
                    Discount Price
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Qty
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='right'>
                    Group Price
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow
                  key={'row.Barcode'}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell
                    component='th'
                    sx={{ fontWeight: 600, fontSize: 14 }}
                    scope='row'
                  >
                    Pedicure
                  </TableCell>
                  <TableCell align='left'>AED 25.00</TableCell>
                  <TableCell align='center'>1</TableCell>
                  <TableCell align='right'>AED 25.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
        <Divider />
      </Grid>
    </Grid>
  );
};

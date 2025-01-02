import { ButtonBase, Skeleton, Stack, useMediaQuery } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';
import { useDeleteCombo, useGetComboDetail } from 'apis/settings/combo/comboApis';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { Subtitle3 } from '@flyksoft/design';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components/importer';
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { ROUTES } from '@flyksoft/routes/router';

import { PackageSetupSideBar } from '../../PackageSetupSideBar';

const EachComboDetails = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: packageDetail, isLoading } = useGetComboDetail(id);
  const deleteCombo = useDeleteCombo()
  const handleDelete = () => {
    deleteCombo.mutate(id)
  };
  const { t } = useTranslation();
  return (
    <Grid
      component='form'
      container
      sx={{
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme) => theme.spacing(4.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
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
      <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
        <Grid
          container
          m={2}
          p={2}
          sx={{
            borderRadius: (theme) => theme.spacing(2.5),
            border: (theme) => `2px solid ${theme.palette.grey[200]}`,
            backgroundColor: (theme) => theme.palette.background.paper,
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
                {t('Combo name')}
              </Body2>
              <Body1 fontSize={20} fontWeight={600}>
                {isLoading ? <Skeleton /> : packageDetail?.name}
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
                      <Link
                        to={`${ROUTES.SETTING_EDIT_COMBO_SETUP.main.helper}/${packageDetail?.id}`}
                      >
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                        >
                          <EditSvg />
                          <Subtitle3>{t('Edit')}</Subtitle3>
                        </MenuItem>
                      </Link>
                      <MenuItem sx={{ gap: 1, py: 1 }} onClick={handleDelete}>
                        <DeleteSvg />
                        <Subtitle3>{t('Delete')}</Subtitle3>
                      </MenuItem>
                    </Menu>
                  </>
                )}
              </PopupState>
            </ButtonBase>
          </Grid>
          <Divider />
          <Grid item>
            <Grid Item mt={4}>
              <TableContainer sx={{ overflowY: 'scroll' }} component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label='simple table'>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>
                        {t('Combo Group')}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align='left'>
                        {/* {t('Price')} */}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align='center'>
                        {/* {t('Visit')} */}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align='right'>
                        {t('Group Price')}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {isLoading && (
                      <TableRow
                        key={'row.Barcode'}
                        sx={{
                          '&:last-child td, &:last-child th': { border: 0 },
                        }}
                      >
                        <TableCell
                          component='th'
                          sx={{ fontWeight: 600, fontSize: 14 }}
                          scope='row'
                        >
                          <Skeleton />
                          <Skeleton />
                        </TableCell>

                        <TableCell align='left'>{/* <Skeleton /> */}</TableCell>
                        <TableCell align='center'>
                          {/* <Skeleton /> */}
                        </TableCell>
                        <TableCell align='right'>
                          <Skeleton />
                        </TableCell>
                      </TableRow>
                    )}
                    {packageDetail?.services?.map((item) => (
                      <TableRow
                        key={'row.Barcode'}
                        sx={{
                          '&:last-child td, &:last-child th': { border: 0 },
                        }}
                      >
                        <TableCell
                          component='th'
                          sx={{ fontWeight: 600, fontSize: 14 }}
                          scope='row'
                        >
                          <Stack
                            direction='row'
                            gap='4px'
                            sx={{ cursor: 'pointer' }}
                          >
                            {item.serviceName}
                          </Stack>
                          {/* {item?.services?.map((service, index) => (
                            <Stack
                              direction='row'
                              gap='4px'
                              sx={{ cursor: 'pointer' }}
                            >
                              {!!index && (
                                <Body2 sx={{ color: '#808080' }} mr={1}>
                                  {t('Or')}
                                </Body2>
                              )}
                              {service.name}
                            </Stack>
                          ))} */}
                          {/* {item?.products?.map((product, index) => (
                            <Stack
                              direction='row'
                              gap='4px'
                              sx={{ cursor: 'pointer' }}
                            >
                              {!!index && (
                                <Body2 sx={{ color: '#808080' }} mr={1}>
                                  {t('Or')}
                                </Body2>
                              )}
                              {product.name}
                            </Stack>
                          ))} */}
                        </TableCell>
                        <TableCell align='left'>
                          {/* {t('AED')}&nbsp;
                          {Number(item?.price / item?.quantity).toFixed(2)} */}
                        </TableCell>
                        <TableCell align='center'>
                          {/* {item.quantity} */}
                        </TableCell>
                        <TableCell align='right'>
                          {t('AED')} {item.servicePrice.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            <Divider />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default EachComboDetails;

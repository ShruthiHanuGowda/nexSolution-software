import Menu from '@mui/material/Menu';
import {
  useDeleteServiceMutation,
  useGetServiceDetailsQuery,
} from 'apis/Service/serviceApis';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useParams } from 'react-router-dom';

import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  Body1,
  Body2,
  Subtitle3,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  ButtonBase,
  Divider,
  Grid,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';

import { Skeleton } from '@mui/material';
import AlertModal from '../../../../../Components/Share/AlertModal';

const SideTabs = [
  'Details',
  'Location',
  'Employee',
  'Resources',
  'Customization',
  'OnlineBooking',
];

export const ServiceCategoryManagement = (props: any) => {
  const { t } = useTranslation();
  const location = useLocation();
  const { id } = useParams();
  const { isLoading, data: serviceDetail } = useGetServiceDetailsQuery(id!);
  const deleteServiceMutation = useDeleteServiceMutation();
  const [openModal, setOpenModal] = useState(false);

  const isActive = (path: any) => {
    return location.pathname.includes(path);
  };
  const handleDelete = () => {
    deleteServiceMutation.mutate(id!);
  };
  return (
    <>
      <AlertModal
        body={t(
          'Are you sure you want to delete this service? Please note that this action is irreversible. Once the service is deleted, all data associated with it will be permanently removed and cannot be recovered.'
        )}
        title={`${t('Delete Service')} ${serviceDetail?.name}`}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onCancel={() => setOpenModal(false)}
        onSubmit={handleDelete}
        cancelText={t('Cancel')}
        submitText={t('Delete')}
      />
      <Grid container p={5} direction='column'>
        <Grid container justifyContent='space-between'>
          <Body2>
            {
              !isLoading &&
              serviceDetail?.category?.name
            }
            {
              isLoading && (
                <Skeleton variant="rectangular" width={210} height={10} />
              )
            }
          </Body2>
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
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                    anchorPosition={{ top: 0, left: 0 }} // You may need to adjust these values
                    MenuListProps={{
                      style: {
                        left: 'auto',
                        right: 0,
                      },
                    }}
                    PopoverClasses={{
                      paper: 'left-menu-paper',
                    }}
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
                      onClick={() => setOpenModal(true)}
                    >
                      <DeleteSvg
                        style={{
                          width: '20px',
                          height: '20px',
                          marginRight: '5px',
                        }}
                      />
                      <Subtitle3 fontSize={14}>{t('Delete')}</Subtitle3>
                    </MenuItem>
                  </Menu>
                </>
              )}
            </PopupState>
          </ButtonBase>
        </Grid>
        <Grid mt={1}>
          <Body1 fontSize={20} fontWeight={600}>
            {
              !isLoading &&
              serviceDetail?.name
            }
            {
              isLoading && (
                <Skeleton variant="rectangular" width={210} height={10} />
              )
            }
          </Body1>
        </Grid>
        <Grid mt={3}>
          <Divider />
        </Grid>
        <Grid container justifyContent={'space-between'} direction='row' mt={4}>
          <Grid lg={3} container direction='column'>
            {
              <Grid container direction='row' mt={4}>
                <Grid lg={4} container direction='column'>
                  {SideTabs.map((tab, i) => (
                    <Grid item mb={5} key={tab + i}>
                      <Link to={tab.toLocaleLowerCase()}>
                        <Typography
                          style={{
                            color: isActive(tab.toLocaleLowerCase())
                              ? '#101010'
                              : '#808080',
                            fontWeight: isActive(tab.toLocaleLowerCase())
                              ? '500'
                              : 'normal',
                          }}
                        >
                          {t(tab)}
                        </Typography>
                      </Link>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            }
          </Grid>
          {props.outlet}
        </Grid>
      </Grid>
    </>
  );
};


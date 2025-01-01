import { useTheme } from '@mui/system';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import {
  Body1,
  Body2,
  Subtitle3,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg, MoreDotsSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ButtonBase, Menu, MenuItem, Skeleton } from '@mui/material';
import { useDeleteServiceResource, useGetServiceResources } from 'apis/Service/serviceApis';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
const ServiceResources = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams();
  const { data: serviceResources, isLoading } = useGetServiceResources(id);
  const deleteResource = useDeleteServiceResource(id)
  const handleDelete = (id: string) => {
    deleteResource.mutate(id)
  }
  const MenuItems = [

    // {
    //   svg: (
    //     <ExportSvg
    //       style={{
    //         width: '20px',
    //         height: '20px',
    //         marginRight: '10px',
    //       }}
    //     />
    //   ),
    //   subtitle: t('Edit'),
    // },
    {
      svg: (
        <DeleteSvg
          style={{
            width: '20px',
            height: '20px',
            marginRight: '10px',
          }}
        />
      ),
      subtitle: t('Delete'),
    },
  ];
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
      spacing={2}
    >

      <>
        {serviceResources?.results?.length > 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {serviceResources?.results?.map((item, index) => (
              <Grid
                container
                p={2}
                lg={8}
                key={index}
                sx={(theme) => ({
                  borderRadius: theme.spacing(2.5),
                  border: `2px solid ${theme.palette.grey[200]}`,
                  backgroundColor: theme.palette.background.paper,
                  width: '600px',
                  [theme.breakpoints.down('sm')]: {
                    width: 'auto',
                  },
                })}
                direction="column"
              >
                <Grid container justifyContent="space-between" alignItems="center">
                  <Body2 fontWeight={600} fontSize={20}>
                    {t('Resource requirement')}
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
                            anchorReference='anchorPosition'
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
                            {MenuItems.map((it) => (
                              <MenuItem
                                sx={{ gap: 1, py: 1 }}
                                onClick={() => {
                                  if (it.subtitle === t('Delete')) {
                                    handleDelete(item?.id);
                                  } else {

                                  }
                                }}
                              >
                                {it.svg}
                                <Subtitle3 fontSize={14}>{it.subtitle}</Subtitle3>
                              </MenuItem>
                            ))}
                          </Menu>
                        </>
                      )}
                    </PopupState>
                  </ButtonBase>
                </Grid>
                <Grid item mt={2.5}>
                  <Body1
                    sx={{
                      color: '#808080',
                    }}
                    fontSize={16}
                    mb={0.5}
                    fontWeight={600}
                  >
                    {t('Resource group')}
                  </Body1>
                  <Body2 fontSize={15} fontWeight={500}>
                    {item.group}
                  </Body2>
                </Grid>
                <Grid item mt={3}>
                  <Body1
                    sx={{
                      color: '#808080',
                    }}
                    fontSize={16}
                    mb={0.5}
                    fontWeight={600}
                  >
                    {t('Resources')}
                  </Body1>
                  <Body2 fontSize={15} fontWeight={500}>
                    {item?.resources?.map((res) => res)}
                  </Body2>
                  {isLoading && (
                    <Skeleton
                      variant="rectangular"
                      width={'50%'}
                      height={10}
                      sx={{ mt: 1 }}
                    />
                  )}
                </Grid>
              </Grid>
            ))}
          </Box>
        ) : (
          <>
            <Body2
              fontWeight={500}
              fontSize={15}
              sx={{ lineHeight: '25px' }}
              mb={2}
            >
              {t(
                'If this service requires resources. You can add resource requirements here.'
              )}
            </Body2>
            <Box display="flex" sx={{ mt: 1 }} flexDirection="row">
              <AddSquare style={{ cursor: 'pointer' }} onClick={() => { }} />
              <Body2
                alignItems="center"
                justifyContent="center"
                display="flex"
                fontSize={15}
                fontWeight={500}
                sx={(theme) => ({
                  ml: 1,
                  color: theme.palette.primary.main,
                  cursor: 'pointer',
                })}
                onClick={() => navigate('req')}
              >
                Add resource requirement
              </Body2>
            </Box>
          </>
        )}
      </>
      {serviceResources?.results?.length > 0 && <Box display='flex' sx={{ mt: 2 }} flexDirection='row'>
        <AddSquare
          style={{ cursor: 'pointer' }}
          onClick={() => { }}
        />{' '}
        <Body2
          alignItems='center'
          justifyContent='center'
          display='flex'
          fontSize={15}
          fontWeight={500}
          sx={{
            ml: 1,
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          onClick={() => navigate('req')}
        >
          Add resource requirement
        </Body2>
      </Box>}
    </Grid>
  );
};
export default ServiceResources;
import { useState } from 'react';
import { useLocation } from 'react-router';
import { Link, useParams } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import {
  useDeleteCategoryMutation,
  useGetCategoryDetailsQuery,
} from 'apis/Category/categoryApi';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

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
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { DeleteSvg, ExportSvg, ImportSvg } from '@flyksoft/icons/svg/common';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common copy/MoreDotsSvg';

import AlertModal from '../../../../../../../Components/Share/AlertModal';

const SideTabs = ['Details', 'Advanced'];
const MenuItems = [
  {
    svg: (
      <ImportSvg
        style={{
          width: '20px',
          height: '20px',
          marginRight: '10px',
        }}
      />
    ),
    subtitle: 'Import',
  },
  {
    svg: (
      <ExportSvg
        style={{
          width: '20px',
          height: '20px',
          marginRight: '10px',
        }}
      />
    ),
    subtitle: 'Export',
  },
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
    subtitle: 'Delete',
  },
];
export const CategoryManagement = (props: any) => {
  const { id } = useParams();
  const location = useLocation();
  const deleteCategoryMutation = useDeleteCategoryMutation(BRANCH_ID);
  const { data: categoryDetail } = useGetCategoryDetailsQuery(id!);
  const [openModal, setOpenModal] = useState(false);
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  const handleDelete = () => {
    deleteCategoryMutation.mutate(id!);
  };
  return (
    <>
      <AlertModal
        body=' Deleting this category will also delete all services in it. This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete Category ${categoryDetail?.name}`}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onCancel={() => setOpenModal(false)}
        onSubmit={handleDelete}
        cancelText='Cancel'
        submitText='Delete'
      />
      <Grid container p={5} direction='column'>
        <Grid container justifyContent='space-between'>
          <Body2>{categoryDetail?.name}</Body2>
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
                    {MenuItems.map((item) => (
                      <MenuItem
                        sx={{ gap: 1, py: 1 }}
                        onClick={() => {
                          if (item.subtitle === 'delete') {
                            // handleDelete();
                            setOpenModal(true);
                          } else console.log('item clicked');
                        }}
                      >
                        {item.svg}
                        <Subtitle3 fontSize={14}>{item.subtitle}</Subtitle3>
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </PopupState>
          </ButtonBase>
        </Grid>
        <Grid mt={1}>
          <Body1 fontSize={20} fontWeight={600}>
            {/* {catTitle} */}
          </Body1>
        </Grid>
        <Grid mt={3}>
          <Divider />
        </Grid>
        <Grid container direction='row' mt={4}>
          <Grid lg={4} container direction='column'>
            {SideTabs.map((tab) => (
              <Grid item mb={5}>
                <Link to={tab.toLocaleLowerCase()}>
                  <Typography
                    style={{
                      color: isActive(tab.toLocaleLowerCase())
                        ? '#101010'
                        : '#808080',
                      fontWeight: isActive(tab.toLocaleLowerCase())
                        ? 'bold'
                        : 'normal',
                    }}
                  >
                    {tab}
                  </Typography>
                </Link>
              </Grid>
            ))}
          </Grid>
          {props.outlet}
        </Grid>
      </Grid>
    </>
  );
};

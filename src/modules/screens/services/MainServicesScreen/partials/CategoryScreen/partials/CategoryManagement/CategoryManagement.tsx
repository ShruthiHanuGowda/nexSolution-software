import Menu from '@mui/material/Menu';
import {
  useDeleteCategoryMutation,
  useGetCategoryDetailsQuery,
} from 'apis/Category/categoryApi';
import { exportServicetApi, importServiceApi } from 'apis/Service/serviceApis';
import { downloadCSV } from 'helpers/downloadCSV';
import { useAtomValue, useSetAtom } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { Link, useParams } from 'react-router-dom';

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
import { DeleteSvg, ExportSvg, ImportSvg } from '@flyksoft/icons/svg/common';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common copy/MoreDotsSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { selectedBranchAtom } from 'store/jotai/branch';
import AlertModal from '../../../../../../../Components/Share/AlertModal';

export const CategoryManagement = (props: any) => {
  const { t } = useTranslation();
  const SideTabs = [t('Details'), t('Advanced')];
  const { id } = useParams();
  const location = useLocation();
  const globalBranch = useAtomValue(selectedBranchAtom);
  const deleteCategoryMutation = useDeleteCategoryMutation();
  const { data: categoryDetail } = useGetCategoryDetailsQuery(id!);
  const [openModal, setOpenModal] = useState(false);
  const setAlert = useSetAtom(alertAtom);
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const MenuItems = [
    {
      svg: (
        <>
          <ImportSvg
            style={{
              width: '20px',
              height: '20px',
              marginRight: '10px',
            }}
          />
          <input
            id='fileInput'
            style={{
              display: 'none',
            }}
            ref={hiddenFileInput}
            type='file'
            onChange={async (e) => {
              if (e.target.files) {
                const file = e.target.files[0];
                const formData = new FormData();
                formData.append('file', file);

                try {
                  if (globalBranch?.id) {
                    await importServiceApi(globalBranch.id, formData);

                    setAlert({
                      open: true,
                      message: 'upload excell successfuly!',
                      severity: 'success',
                    });
                    return;
                  }

                  setAlert({
                    open: true,
                    message: 'Please select a branch at top!',
                    severity: 'error',
                  });

                } catch (e: any) {
                  setAlert({
                    open: true,
                    message: `${e.response.data.error ? e.response.data.error : '  upload excell  unsuccessfully!'}`,
                    severity: 'error',
                  });
                }
              }
            }}
          />
        </>
      ),
      subtitle: t('Import'),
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
      subtitle: t('Export'),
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
      subtitle: t('Delete'),
    },
  ];
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  const handleDelete = () => {
    deleteCategoryMutation.mutate(id!);
  };

  const DownloadHandler = async () => {
    try {
      const url = await exportServicetApi();

      downloadCSV(url.file, 'ServiceListExport');
    } catch (e: any) {
      setAlert({
        open: true,
        message: `${e.response.data.error ? e.response.data.error : '  download excell  unsuccessfully!'}`,
        severity: 'error',
      });
    }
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
        submitText={t('Delete')}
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
                          if (item.subtitle === t('Export')) {
                            DownloadHandler();
                          }
                          if (item.subtitle === t('Import')) {
                            hiddenFileInput?.current?.click();
                          }
                          if (item.subtitle === t('Delete')) {
                            // handleDelete();
                            setOpenModal(true);
                          } else {

                          }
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

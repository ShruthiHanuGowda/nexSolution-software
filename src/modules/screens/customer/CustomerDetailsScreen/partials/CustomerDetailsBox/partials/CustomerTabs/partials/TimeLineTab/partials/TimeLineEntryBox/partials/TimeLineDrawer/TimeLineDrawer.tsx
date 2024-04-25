import { useParams } from 'react-router-dom';
import { ButtonBase } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useDeleteTimeLine, useGetTimeLine } from 'apis/Customer/customerApi';
import { useAtomValue, useSetAtom } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Body1, Body2, Box, Subtitle2, Subtitle3 } from '@flyksoft/design';
import { Drawer, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { DeleteSvg } from '@flyksoft/icons/svg/common';
import { CloseSvg } from '@flyksoft/icons/svg/common/CloseSvg';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { timelineAtom } from '../../..';
import { currentTimeLineNoteAtom } from '..';
export const TimeLineDrawer = (props: any) => {
  const { id } = useParams();
  const currentTimeLineNote = useAtomValue(currentTimeLineNoteAtom);
  const setCurrentTimeline = useSetAtom(timelineAtom);
  const setAlert = useSetAtom(alertAtom);

  const { data: timeLine, isLoading } = useGetTimeLine(
    id,
    BRANCH_ID,
    currentTimeLineNote
  );
  const deleteTimelineMutation = useDeleteTimeLine(BRANCH_ID, id);

  const handleEdit = () => {
    setCurrentTimeline({
      id: timeLine?.id,
      note: timeLine?.note,
      date: timeLine?.date,
      duration: 0,
      category: timeLine?.category,
      employee: timeLine?.employee?.id,
    });
    props.onClose();
  };

  const list = () => (
    <Box sx={{ width: { lg: '500px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: { lg: 4, xs: 3 },
          pb: {
            lg: 8,
            xs: 3,
          },
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box sx={{ display: 'flex' }}>
            <ButtonBase onClick={props.onClose}>
              <CloseSvg />
            </ButtonBase>
            <Subtitle2 ml={2} fontSize={20}>
              View Note
            </Subtitle2>
          </Box>
          <Box>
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
                      {/* <MenuItem
                        sx={{ gap: 1, py: 1 }}
                        onClick={
                          () => handleEdit()

                          // navigate(ROUTES.PRODUCT_EDIT.main.href)
                        }
                      >
                        <EditSvg />
                        <Subtitle3>Edit</Subtitle3>
                      </MenuItem> */}
                      <MenuItem
                        sx={{ gap: 1, py: 1 }}
                        onClick={() => {
                          deleteTimelineMutation.mutate(timeLine?.id, {
                            onSuccess: () => {
                              props.onClose();
                              setAlert({
                                open: true,
                                message: 'Note successfully deleted',
                                severity: 'success',
                              });
                            },
                            onError: () => {
                              setAlert({
                                open: true,
                                message: error.message,
                                severity: 'error',
                              });
                            },
                          });
                        }}
                      >
                        <DeleteSvg />
                        <Subtitle3>Delete</Subtitle3>
                      </MenuItem>
                    </Menu>
                  </>
                )}
              </PopupState>
            </ButtonBase>
          </Box>
        </Box>
        {isLoading ? (
          <Loading />
        ) : (
          <Grid container direction='column' mt={4}>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: '#808080',
                  fontWeight: 600,
                }}
                mb={1}
              >
                Note
              </Body2>
              <InputText
                placeholder='This is a lorem ipsum text.'
                multiline
                rows={4}
                value={timeLine?.note}
              />
            </Grid>
            <Grid item mb={2} mt={2}>
              <Body1
                mb={1}
                fontSize={13}
                fontWeight={600}
                sx={{ color: '#808080' }}
              >
                Created Date
              </Body1>
              <Body2 fontSize={13} fontWeight={500}>
                {timeLine?.date}
              </Body2>
            </Grid>
            <Grid item mb={2}>
              <Body1
                mb={1}
                fontSize={13}
                fontWeight={600}
                sx={{ color: '#808080' }}
              >
                Employee
              </Body1>
              <Body2 fontSize={13} fontWeight={500}>
                {timeLine?.employee?.firstName} {timeLine?.employee?.lastName}
              </Body2>
            </Grid>
            <Grid item mb={2}>
              <Body1
                mb={1}
                fontSize={13}
                fontWeight={600}
                sx={{ color: '#808080' }}
              >
                Duration(minutes)
              </Body1>
              <Body2 fontSize={13} fontWeight={500}>
                {timeLine?.duration} min
              </Body2>
            </Grid>
            <Grid item mb={2}>
              <Body1
                mb={1}
                fontSize={13}
                fontWeight={600}
                sx={{ color: '#808080' }}
              >
                Category
              </Body1>
              <Body2 fontSize={13} fontWeight={500}>
                {timeLine?.category}
              </Body2>
            </Grid>
          </Grid>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      <div>
        <Drawer anchor='right' open={props.open} onClose={props.onClose}>
          {list()}
        </Drawer>
      </div>
    </>
  );
};

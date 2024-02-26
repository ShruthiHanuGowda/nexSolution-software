import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Body1, Body2, Box, ButtonBase } from '@flyksoft/design/components';
import { MoreDotsSvg, NavigatePicSvg, UploadSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { Grid } from '@flyksoft/design/components/importer';
import { TimeLineTable } from './partials/TimeLineTable/TimeLineTable';
export const TimeLineEntryBox = () => {
  return (
    <>
      <Grid item mt={5}>
        <Body2 fontSize={16} fontWeight={500} sx={{ textAlign: 'center' }}>
          Filter by:
        </Body2>
      </Grid>
      <Grid container justifyContent='center' mt={3}>
        <Grid item mr={1} pr={1} sx={{ borderRight: '1px solid #C0C0C0' }}>
          <Body2 fontSize={16} fontWeight={500}>
            All
          </Body2>
        </Grid>
        <Grid item mr={1} pr={1} sx={{ borderRight: '1px solid #C0C0C0' }}>
          <Body2 fontSize={16} fontWeight={500}>
            Appointment
          </Body2>
        </Grid>
        <Grid item mr={1} pr={1} sx={{ borderRight: '1px solid #C0C0C0' }}>
          <Body2 fontSize={16} fontWeight={500}>
            Sales
          </Body2>
        </Grid>
        <Grid item>
          <Body2 fontSize={16} fontWeight={500}>
            Notes
          </Body2>
        </Grid>
      </Grid>
      <Box
        sx={{
          mt: { lg: 5, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
          <Grid item>
            <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
              14 November, 2023 . Note
            </Body2>
          </Grid>
          <Grid item>
            <TimeLineTable />
          </Grid>
      </Box>
    </>
  );
};

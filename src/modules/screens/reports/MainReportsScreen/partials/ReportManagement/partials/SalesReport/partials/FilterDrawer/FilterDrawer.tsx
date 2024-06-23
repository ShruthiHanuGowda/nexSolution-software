import { Dispatch, FunctionComponent, SetStateAction, useState } from 'react';

import { Box, ButtonBase, Drawer, Subtitle2 } from '@flyksoft/design';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';
import { salesReportApiRequest } from 'apis/Report/ReportApi';

export const FilterDrawer: FunctionComponent<{
  open: boolean;
  onClose: () => void;
  setFilerVAlue: Dispatch<SetStateAction<salesReportApiRequest>>
  filterValue: salesReportApiRequest
}> = (props) => {
  const [inactive, setInactive] = useState();

  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>Filter</Subtitle2>
        </Box>
      </Box>
      <Box>
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={props.filterValue.includeInactiveEmployees}
              sx={{ mr: 2 }}
              size='medium'
              checked={props.filterValue.includeInactiveEmployees}
              onChange={() => props.setFilerVAlue({ ...props.filterValue, includeInactiveEmployees: !props.filterValue.includeInactiveEmployees })}
            />
          }
          label='Include inactive employees'
        />
      </Box>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '560px', xs: '100%' },
              overflow: 'scroll',
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};

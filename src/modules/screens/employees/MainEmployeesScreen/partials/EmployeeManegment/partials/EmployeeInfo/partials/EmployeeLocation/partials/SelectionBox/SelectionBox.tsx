import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEmployeeLocationStatus } from 'apis/Employee/EmployeeApis';

import { Box, FormControlLabel, Switch } from '@flyksoft/design';

import { WarningModal } from './WarningModal';
interface ISelectionBoxProps {
  label: string;
  id: string;
  isActive: boolean;
  locationCounts: number;
}

export const SelectionBox: React.FC<ISelectionBoxProps> = (props) => {
  const [open, setOpen] = useState(false);
  const matches = useMediaQuery('(max-width:450px)');
  const theme = useTheme();
  const [active, setActive] = useState(false);
  const { id } = useParams();
  const changeLocationStatusMutation = useEmployeeLocationStatus(id!);
  useEffect(() => {
    setActive(props.isActive);
  }, []);
  return (
    <>
      <WarningModal open={open} onClose={() => setOpen(false)} />
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          mb: { lg: 4, xs: 4 },
          mx: { xs: 2 },
          mt: 2,
          py: { lg: 4, xs: 2 },
          px: { lg: 7, sm: 5 },
        }}
      >
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: matches ? '12px' : '16px',
              fontWeight: 500,
              textAlign: 'right',
              [theme.breakpoints.down('sm')]: {
                marginLeft: 2,
              },
            },
            [theme.breakpoints.down('sm')]: {
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            },
          }}
          control={
            <Switch
              checked={active ?? false}
              onChange={(e) => {
                if (props.locationCounts === 1) {
                  setOpen(true);
                } else {
                  setActive(e.target.checked ?? false);
                  changeLocationStatusMutation.mutate({
                    branchId: props.id,
                    isActive: e.target.checked ?? false,
                  });
                }
              }}
              sx={{ mr: { lg: 3, xs: 0 }, ml: { xs: 2 } }}
              size='medium'
            />
          }
          label={props.label}
        />
      </Box>
    </>
  );
};

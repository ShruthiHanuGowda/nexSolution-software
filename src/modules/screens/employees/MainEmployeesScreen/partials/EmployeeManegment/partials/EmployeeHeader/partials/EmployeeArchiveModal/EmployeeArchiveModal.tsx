import React, { useState } from 'react';
import { ButtonBase, useTheme } from '@mui/material';
import { useArchiveEmployeeMutation } from 'apis/Employee/EmployeeApi';
import { useHandleArchiveEmployee } from 'apis/Employee/EmployeeApis';

import { Body1, Box, Button, H4 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

type EmployeeArchiveModalProps = {
  employeeId: string;
  onclose: () => void;
  archive: boolean;
};

export const EmployeeArchiveModal: React.FC<EmployeeArchiveModalProps> = (
  props
) => {
  const theme = useTheme();
  const [archiveEmployee] = useArchiveEmployeeMutation();
  const [loading, setLoading]= useState<boolean>(false);

  const employeeArchiveHandler = async (employeeId: string) => {
    setLoading(true);
    await handleArchiveEmployee(employeeId);
    setLoading(false);
  };

  const { handleArchiveEmployee, isLoading } = useHandleArchiveEmployee(
    props.archive
  );

  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { lg: 580, xs: 300 },
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.8),
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: { lg: 5, xs: 0 },
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <ButtonBase
            sx={{ position: 'absolute', top: '-1rem', right: '-1rem' }}
            onClick={() => props.onclose()}
          >
            <CloseSvg />
          </ButtonBase>
          <H4 sx={{ fontSize: { lg: 28, xs: 15 }, fontWeight: 600 }}>
            {props.archive ? 'Archive Employee' : 'UnArchive Emplooye'}
          </H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: { lg: 16, xs: 13 },
              [theme.breakpoints.down('sm')]: {
                textAlign: 'center',
                mb: 1,
              },
            }}
          >
            {props.archive
              ? 'Are you sure you want to archive employee ?'
              : 'Are you sure you want to unarchive employee ?'}
          </Body1>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 400,
              textAlign: 'center',
              px: 2,
              fontSize: { lg: 16, xs: 13 },
              [theme.breakpoints.down('sm')]: {
                textAlign: 'center',
                mb: 1,
              },
            }}
          >
            {props.archive
              ? 'employee will no longer be able to login and will be removed from Flyksoft. You can un-archive the employee later if needed.'
              : 'you are unarchiving the employee'}
          </Body1>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              pt: 2,
            }}
          >
            <Button
              variant='outlined'
              sx={{ px: 4 }}
              onClick={() => props.onclose()}
            >
              Cancel
            </Button>
            <Button
            loading={loading}
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              disabled={isLoading}
              onClick={async() => {
                await employeeArchiveHandler(props.employeeId);
                props.onclose();
              }}
            >
              {props.archive ? 'Archive' : 'UnArchive'}
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

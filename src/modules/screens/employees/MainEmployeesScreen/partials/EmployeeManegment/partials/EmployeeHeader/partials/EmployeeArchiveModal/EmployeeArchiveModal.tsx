import React from 'react';
import { Body1, Box, Button, H4 } from '@flyksoft/design/components';
import { useArchiveEmployeeMutation } from 'apis/Employee/EmployeeApi';

type EmployeeArchiveModalProps = {
  employeeId: number;
  onclose: () => void;
};

export const EmployeeArchiveModal: React.FC<EmployeeArchiveModalProps> = (
  props
) => {
  const [archiveEmployee] = useArchiveEmployeeMutation();

  const employeeArchiveHandler = async (employeeId: number) => {
    const archiveRes = await archiveEmployee({ id: employeeId });
    if (archiveRes?.data?.status) {
      props.onclose();
    }
  };

  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 580,
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.8),
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <H4 sx={{ fontSize: 28, fontWeight: 600 }}>Archive Employee</H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
            }}
          >
            Are you sure you want to archive Guy webb?
          </Body1>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              textAlign: 'center',
              px: 2,
            }}
          >
            Guy will no longer be able to login and will be removed from
            Flyksoft. You can un-archive the employee later if needed.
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
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => employeeArchiveHandler(props.employeeId)}
            >
              Archive
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

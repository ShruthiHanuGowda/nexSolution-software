import React, { useState } from 'react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';

import { Avatar, Body1 } from '@flyksoft/design';
import { Box, Grid, Modal } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';

import { EmployeeArchiveModal } from '../EmployeeHeader/partials';
import { Link } from '@mui/material';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
}

export const ListEmployeeArchiveModal: React.FunctionComponent<
  MyComponentProps
> = ({ open, onClose }) => {
  const { data: archivedEmployees } = useGetEmployees('', true);
  const [employeeArchivedModal, setEmployeeArchivedModal] = useState(false);
  const [empId, setEmpId] = useState('');

  return (
    <div>
      <Modal
        aria-labelledby='transition-modal-title'
        aria-describedby='transition-modal-description'
        open={open}
        onClose={() => onClose()}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Box>

          <Fade in={open}>
            <Box
              sx={{
                position: 'absolute' as const,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: { lg: 600, md: 450, xs: 300 },
                height: '500px',
                bgcolor: 'background.paper',
                boxShadow: 24,
                p: { lg: 4, md: 2 },
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              }}
            >
              <Grid
                sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
                onClick={() => onClose()}
              >
                <CloseSvg
                  style={{ width: '30px', height: '30px', cursor: 'pointer' }}
                />
              </Grid>
              <Box

                sx={{
                  display: 'grid',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                  gap: 2.5,
                  mt: { lg: 4, xs: 0 },
                  width: '100%',
                  height: '40rem',
                  overflow: 'scroll',
                }}
              >
                {archivedEmployees?.results?.map((emp) => {
                  return (
                    <Link
                      key={emp.id}
                      onClick={() => {
                        setEmployeeArchivedModal(true);
                        setEmpId(emp.id);
                      }}
                      sx={{
                        display: 'flex',
                        gap: 2,
                        textDecoration: 'none',
                        cursor: 'pointer',
                        alignItems: 'center',
                        justifyContent: 'start',
                      }}
                    >
                      <Avatar sx={{ width: 50, height: 50 }} src={emp?.image} />
                      <Body1
                        sx={{ fontWeight: '500', fontSize: { lg: 16, xs: 14 } }}
                      >
                        {emp.name}
                      </Body1>
                    </Link>
                  );
                })}
              </Box>
            </Box>
          </Fade>
        </Box>
      </Modal>
      <Modal
        open={employeeArchivedModal}
        onClose={() => setEmployeeArchivedModal(false)}
      >
        <Box>
          <EmployeeArchiveModal
            employeeId={empId}
            onclose={() => setEmployeeArchivedModal(false)}
            archive={false}
          />
        </Box>
      </Modal>
    </div>
  );
};

import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';

import { Box, Button, Hidden } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

import { ListEmployeeArchiveModal } from '../ListEmployeeArchiveModal/ListEmployeeArchiveModal';

import { EmployeeListItem } from './partials';
import { Skeleton } from '@mui/material';
import { AppContext } from '@flyksoft/app/App';

export interface GetEmployeesResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: Result[];
  [property: string]: any;
}

export interface Result {
  id: string;
  image?: string;
  name: string;
  [property: string]: any;
}


export const EmployeeList = () => {
  const theme = useTheme();
  const matches = useMediaQuery('(max-width:1200px)');
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const { data: employees,refetch,isLoading } = useGetEmployees('', false);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {addEmployeeList}: any = useContext(AppContext);

  useEffect(() => {
    refetch();
  }, [refetch, addEmployeeList]); 
  
  return (
    <>

      {!isLoading ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            py: 3,
            px: { lg: 3, xs: 2 },
            overflow: 'scroll',
            height: 'calc(100vh - 135px)',

          }}
        >
          <Hidden lgDown>
            <Button
              sx={{ borderRadius: (theme) => theme.spacing(1.5), py: 1.7 }}
              variant='contained'
              size='medium'
              fullWidth
              startIcon={<AddSvg />}
              onClick={() => navigate(ROUTES.EMPLOYEES_ADD.main.href)}
            >
              {t('Add Employee')}
            </Button>
          </Hidden>
          <Box sx={{ display: 'grid', gap: 2.5, mt: { lg: 4, xs: 0 } }}>
            {employees?.results?.map((emp) => (
              <EmployeeListItem
                key={emp.id}
                image={emp?.image || ''}
                name={emp.name}
                employeeId={emp.id}
              />
            ))}
          </Box>

          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              [theme.breakpoints.down('sm')]: {
                justifyContent: 'space-between',
              },
            }}
            mt={5}
          >
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                py: 1.7,
                backgroundColor: (theme) => theme.palette.grey.A100,
                color: (theme) => theme.palette.text.secondary + ' !important',
                boxShadow: (theme) => theme.shadows[16],
                width: '100%',
                marginRight: '1rem',
                '&:hover': {
                  backgroundColor: (theme) =>
                    theme.palette.grey.A100 + ' !important',
                  color: (theme) => theme.palette.text.secondary + ' !important',
                },
                [theme.breakpoints.down('sm')]: {
                  px: '10px !important',
                },
              }}
              variant='contained'
              size='medium'
              onClick={() => setShowArchiveModal(true)}
            >
              {t('Show Archived Employees')}
            </Button>
            {matches ? (
              <AddBottomButton
                onclick={() => navigate(ROUTES.EMPLOYEES_ADD.main.href)}
              />
            ) : null}
          </Box>
          <ListEmployeeArchiveModal
            open={showArchiveModal}
            onClose={() => setShowArchiveModal(false)}
          />
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            py: 3,
            px: { lg: 3, xs: 2 },
            overflow: 'scroll',
            height: 'calc(100vh - 135px)',

          }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              [theme.breakpoints.down('sm')]: {
                justifyContent: 'space-between',
              },
            }}
            mb={2}
          >

            <Skeleton variant="rounded" width={'90%'} height={51} />
          </Box>


          <Box sx={{ display: 'grid', gap: 2.5, mt: { lg: 2, xs: 0 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: { lg: 1, xs: 0 } }}>
              <Skeleton variant="circular" width={60} height={60} />
              <Skeleton variant="text" sx={{ ml: 2 }} height={30} width={'60%'} />
            </Box>
          </Box>

          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              [theme.breakpoints.down('sm')]: {
                justifyContent: 'space-between',
              },
            }}
            mt={5}
          >
            <Skeleton variant="rounded" width={'90%'} height={51} />
          </Box>

        </Box>
      )}



    </>
  );
};

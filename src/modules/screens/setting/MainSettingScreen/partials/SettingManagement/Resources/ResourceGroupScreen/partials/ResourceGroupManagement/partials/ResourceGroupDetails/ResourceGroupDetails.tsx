import { useState } from 'react';
import {
  Grid,
  Box,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useNavigate } from 'react-router-dom';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

export const ResourceGroupDetails = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState<boolean>(false);
  return (
    <>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '600px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
      >
        <Grid container direction='column'>
          <Grid item mt={2} sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Body2 fontWeight={600} fontSize={20}>
              Details
            </Body2>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) =>
                  `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              startIcon={<EditSvg />}
              onClick={() => navigate(ROUTES.SETTING_RESOURCES_EDIT_GROUP.main.href)}
            >
              Edit
            </Button>
          </Grid>
          <Grid item mb={2} mt={4}>
            <Body1 sx={{ color: '#808080' }} fontWeight={600} fontSize={16}>
              Group Name
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              Room
            </Body2>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { FormTemplateSideBar } from '../FormTemplateSideBar/FormTemplateSideBar';
import {
  InputText,
  Select,
  MenuItem,
  Button,
  Box,
} from '@flyksoft/design/components';
import { useTheme } from '@mui/system';

export const AddFormTemplate = (props) => {
  const [change, setChange] = useState();
  const theme = useTheme();
  const matches = useMediaQuery('(min-width:900px)');
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <FormTemplateSideBar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid
            container
            p={2}
            lg={8}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '550px',
              [theme.breakpoints.down('sm')]: {
                width: 'auto',
              },
            }}
            direction='column'
            mt={4}
            mb={20}
          >
            <Grid container justifyContent='space-between' alignItems='center'>
              <Body2 fontWeight={600} fontSize={20}>
                New Form Template
              </Body2>
            </Grid>
            <Grid item mt={3}>
              <Body2
                sx={{
                  color: '#808080',
                  fontWeight: 500,
                }}
                mb={1}
              >
                Enter a name and optional description. The name will be visible
                to clients and the description will appear when filling out the
                form.
              </Body2>
            </Grid>
            <Grid item mt={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Name
              </Body2>
              <InputText
                value={change}
                onChange={(e) => setChange(e.target.value)}
                size='small'
                placeholder='Enter a name'
              />
            </Grid>
            <Grid item mt={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Description
              </Body2>
              <InputText
                value={change}
                onChange={(e) => setChange(e.target.value)}
                size='small'
                multiline
                rows={3}
                placeholder='Enter an optional description'
              />
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button
                variant='outlined'
                onClick={() => props.setEditMode(false)}
              >
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
              >
                Create
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

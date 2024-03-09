import { useState, useEffect } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { addItem } from 'reducers/index';
import { useDispatch } from 'react-redux';

export const FormLayoutChange = (props) => {
  const [email, setEmail] = useState('');
  const theme = useTheme();
  const dispatch = useDispatch();

  return (
    <>
      <Grid container direction=' column' lg={10}>
        <Grid item>
          <Body2 fontSize={16} fontWeight={600}>
            Form Fields
          </Body2>
        </Grid>
        <Grid
          container
          p={3}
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
          mt={2}
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              Layout - Section Title
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
              Displays a title that can be used to visually separate different sections of the form.
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Section title
            </Body2>
            <InputText
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size='small'
              placeholder='Enter section title'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => { props.onChange() }}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { { dispatch(addItem('layout')); props.onChange() } }}
              >
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

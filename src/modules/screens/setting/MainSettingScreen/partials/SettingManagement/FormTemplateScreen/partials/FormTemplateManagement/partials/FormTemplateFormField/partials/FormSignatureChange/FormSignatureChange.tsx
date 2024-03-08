import { useState, useEffect } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { addItem } from 'reducers/index';
import { useDispatch } from 'react-redux';
export const FormSignatureChange = (props) => {
  const [signature, setSignature] = useState('');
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
              Signature
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
              Displays a toggle that can be either on or off.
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
              Signature label
            </Body2>
            <InputText
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              size='small'
              placeholder='Signature'
            />
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={<Switch size='medium' />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => { props.onChange() }}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { { dispatch(addItem('Signature')); props.onChange() } }}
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

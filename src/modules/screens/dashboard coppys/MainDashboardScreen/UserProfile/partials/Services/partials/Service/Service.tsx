import React, { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/material';
import {
  Body2,
  Box,
  FormControlLabel,
  InputText,
  Switch,
} from '@flyksoft/design';

interface IService {
  id: number;
  active: boolean;
  name: string;
}

interface IServiceProps {
  onActive: (id: number) => void;
  service: IService
}

export const Service: React.FC<IServiceProps> = (props) => {
  const [additionalOption, setAdditionalOption] = useState(false);
  const theme = useTheme();
  return (
    <Grid
      item
      p={5}
      mb={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '750px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={2}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Grid item>
          <FormControlLabel
            sx={{
              alignItems: 'center',
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch checked={props.service.active} onChange={() => props.onActive(props.service.id)} sx={{ mr: 3 }} size='medium' />}
            label='Manicure'
          />
        </Grid>
        <Grid mt={3} item sx={{
          display: "flex",
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'center'
        }}>
          <Body2>Duration</Body2>
          <Box>
            <InputText
              size='small'
              sx={{
                color: 'black',
                padding: '-.5rem .1rem',
                width: '8rem',
                '& .MuiInputBase-root': { border: 'none' },
                '& .MuiInputBase-root:focus-within': { border: 'none' },
                '& .MuiInputBase-root:hover': { border: 'none' },
              }}
              placeholder='1h 30min'
            />
            <Body2 sx={{ color: '#808080', borderTop: '1px solid #808080' }}>
              Reset to default
            </Body2>
          </Box>

        </Grid>
        <Grid mt={3} item sx={{
          display: "flex",
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'center'
        }}>
          <Body2>Price</Body2>
          <Box>
            <InputText
              size='small'
              sx={{
                color: 'black',
                padding: '-.5rem .1rem',
                width: '8rem',
                '& .MuiInputBase-root': { border: 'none' },
                '& .MuiInputBase-root:focus-within': { border: 'none' },
                '& .MuiInputBase-root:hover': { border: 'none' },
              }}
              placeholder='AED 35.00'
            />
            <Body2 sx={{ color: '#808080', borderTop: '1px solid #808080' }}>
              Reset to default
            </Body2>
          </Box>
        </Grid>
        {
          additionalOption ?
            <>

              <Grid lg={12} mt={5}
                sx={{

                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                <Body2>
                  Enable in online booking
                </Body2>
                <Switch
                  size='medium'
                />
              </Grid>
              <Grid
                lg={12}
                mt={3}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',

                }}>
                <Body2>
                  Online booking
                </Body2>
                <Body2 sx={{
                  color: '#5546A0',
                  cursor: 'pointer'
                }}>
                  Direct link
                </Body2>
              </Grid>
            </>
            : <Body2
              onClick={() => setAdditionalOption(true)}
              sx={{
                color: '#5546A0',
                cursor: 'pointer'
              }}>
              Additional Option
            </Body2>
        }

      </Grid>
      <Grid mt={2} item>
      </Grid>
    </Grid>
  )
}
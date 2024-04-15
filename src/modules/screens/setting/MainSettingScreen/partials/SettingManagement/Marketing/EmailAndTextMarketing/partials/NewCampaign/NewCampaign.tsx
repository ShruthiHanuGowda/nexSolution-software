import { useState } from 'react'
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const NewCampaign = () => {
  const theme = useTheme();
  const [advancedOpt, setAdvancedOpt] = useState<boolean>(false)
  return (
    <>
      <Grid
        item
        p={2}
        mb={2}
        lg={11}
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
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            New Campaign
          </Body2>
        </Grid>
        <Grid mt={3} container direction="column">
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Campaign Name
          </Body2>
          <InputText
            value={''}
            onChange={(e) => console.log('ho')}
            size='small'
            placeholder='Enter campaign name'
          />
        </Grid>
        <Grid mt={3} container direction="column">
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Subject line
          </Body2>
          <InputText
            value={''}
            onChange={(e) => console.log('ho')}
            size='small'
            placeholder='Enter a subject line'
          />
        </Grid>
        <Grid item mt={2}>
          {!advancedOpt ? <Body2 onClick={() => setAdvancedOpt(true)} fontSize={16} fontWeight={500} sx={{
            color: '#5546A0',
            cursort: 'pointer'
          }}>
            Advanced Option
          </Body2> :
            <>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Subject line
              </Body2>
              <InputText
                value={''}
                onChange={(e) => console.log('ho')}
                size='small'
                placeholder='Enter a subject line'
              />
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                The text will appear in the email preview after the subject line.
              </Body2>
            </>
          }
        </Grid>
      </Grid>
    </>
  )
} 
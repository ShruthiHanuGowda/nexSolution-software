import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  InputText,
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const ReceiptSetting = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [footerText, setFooterText] = useState<string>('');
  const [showService, setShowService] = useState<boolean>(false);
  return (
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
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Receipt Settings
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Specify whether service providers should be displayed on the receipt, and
          add some custom text which will be displayed at the bottom of the receipt.
        </Body2>
      </Grid>
      {editMode ?
        <Grid container direction="column">
          <Grid item mt={3}>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={showService}
                  onChange={() => setShowService(!showService)}
                />
              }
              label='Show service provider on receipt'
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
              Custom footer text
            </Body2>
            <InputText
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              size='small'
              placeholder='Enter custom footer text'
              multiline
              rows={3}
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => setEditMode(false)}
            >
              Save
            </Button>
          </Box>
        </Grid>
        :
        <>
          <Grid mt={3} item>
            <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
              Show service provider on receipt
            </Body2>
            <Body2 mt={2} fontWeight={500} fontSize={15}>
              No
            </Body2>
          </Grid>
          <Grid mt={3} item>
            <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
              Custom footer text
            </Body2>
            <Body2 mt={2} fontWeight={500} fontSize={15}>
              -
            </Body2>
          </Grid>
        </>
      }
    </Grid>
  )
} 
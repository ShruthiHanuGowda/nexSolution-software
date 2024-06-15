import {
  Box,
  Button,
  Grid,
  InputText
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { useTheme } from '@mui/system';
import { getAdvancedSettingResult, updatetipButtons } from 'apis/settings/advanceSetting/advanceSettingApi';
import { FC, useEffect, useState } from 'react';
import { QueryObserverResult, RefetchOptions, RefetchQueryFilters } from 'react-query';

interface tipButtonsProps {
  data: getAdvancedSettingResult["tipButtons"],
  advanceSettingRefetch: <TPageData>(options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>

}
export const TipButtons: FC<tipButtonsProps> = ({ data, advanceSettingRefetch }) => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [tipButton, setTipButton] = useState<string>('');
  useEffect(() => {
    if (data) {
      setTipButton(data);
    }
  }, [data])
  return (
    <Grid
      item
      p={'32px'}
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
          Tip Buttons
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Enter the tip buttons that appear on the payments screen of the Flyksoft
          checkout, separated by a comma.
        </Body2>
      </Grid>
      {editMode ?
        <Grid container direction="column">
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Tip buttons(%)
            </Body2>
            <InputText
              value={tipButton}
              onChange={(e) => setTipButton(e.target.value)}
              size='small'
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={async () => { await updatetipButtons(tipButton); await advanceSettingRefetch; setEditMode(false) }}
            >
              Save
            </Button>
          </Box>
        </Grid>
        :
        <Grid mt={3} item>
          <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
            Tip Buttons(%)
          </Body2>
          <Body2 mt={2} fontWeight={500} fontSize={15}>
            {tipButton}
          </Body2>
        </Grid>
      }
    </Grid >
  )
} 
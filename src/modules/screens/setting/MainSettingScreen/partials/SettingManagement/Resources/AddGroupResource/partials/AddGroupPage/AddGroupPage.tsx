import { useState } from 'react';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  InputText,
  Button,
} from '@flyksoft/design/components';
import { useTheme } from '@mui/system';
import { useNavigate } from 'react-router';

export const AddGroupPage = (props: { edit: boolean }) => {
  const theme = useTheme();
  const [group, setGroup] = useState('');
  const navigate = useNavigate();

  return (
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
      ml={4}
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {props?.edit ? "Edit Resource Group" : "New Resource Group"}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Group Name
        </Body2>
        <InputText
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          size='small'
          placeholder='Enter group name'
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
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
  );
};

import { useState } from 'react';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import {
  InputText,
  Select,
  MenuItem,
  Button,
} from '@flyksoft/design/components';
import { ROUTES } from '@flyksoft/routes/router';
import { useTheme } from '@mui/system';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { useNavigate } from 'react-router';
import { SelectChangeEvent } from '@mui/material/Select';

const BRANCHES = [
  'Beautiful Minds Salon',
  'Beautiful Minds Salon Business Bay'
];

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 48 * 4.5 + 8,
      width: 250,
    },
  },
};

export const AddEditPage = (props: { edit: boolean }) => {
  const theme = useTheme();
  const [businessName, setBusinessName] = useState('');
  const [branch, setBranch] = useState<string[]>([]);
  const [country, setCountry] = useState('');
  const navigate = useNavigate();
  const handleChange = (event: SelectChangeEvent<typeof branch>) => {
    const value = event;
    setBranch(
      typeof value === 'string' ? value.split(',') : value,
    );
  };
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: 'auto',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
        overflow: 'hidden',
      }}
      direction='column'
      mt={4}
      ml={4}
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {props.edit ? "Edit Resource" : "New Resource"}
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
          Resource Name
        </Body2>
        <InputText
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          size='small'
          placeholder='champagne Room, Machine 1, etc.'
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
          Group Name
        </Body2>
        <Select
          onChange={(value) => {
            setCountry(value);
          }}
          defaultValue='Select group'
          fullWidth
        >
          {[
            { value: 'group1', lable: 'group1' },
            { value: 'group2', lable: 'group2' },
            { value: 'group3', lable: 'group3' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid item mt={1}>
        <ClickText
          text="Add group"
          ClickIcon={<AddSquare />}
          onClick={() => navigate(ROUTES.SETTING_RESOURCES_ADD_GROUP.main.href)}
        />
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Branch
        </Body2>
        <Select
          value={branch}
          defaultValue='Select markup tools'
          fullWidth
          onChange={handleChange}
          name='branch'
          renderValue={(selected) => selected.join(', ')}
          multiple
          MenuProps={MenuProps}
        >
          {
            BRANCHES.map((name) => (
              <MenuItem key={name} value={name} sx={{ py: 0 }}>
                <Checkbox checked={branch.indexOf(name) > -1} />
                <ListItemText primary={name} />
              </MenuItem>
            ))
          }
        </Select>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => props.setEditMode(false)}>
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

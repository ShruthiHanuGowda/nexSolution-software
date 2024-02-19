import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Divider } from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
  Select,
  MenuItem,
  Button,
  Box,
} from '@flyksoft/design/components';
import { useNavigate } from 'react-router-dom';

export const AddProductCategory = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  return (
    <Grid
      container
      m={{ sm: 2, md: 2, lg: 5 }}
      mr={{ sm: 0, md: 0, lg: 15 }}
      ml={{ xl: 5, lg: 0 }}
      p={2}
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
      <Body1 fontWeight={900} fontSize={20} m={1} mb={3}>
        New Category
      </Body1>
      <Divider mb={2} />
      <Grid item mb={2} mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 400,
          }}
          mb={1}
        >
          Category Name
        </Body2>
        <Select
          onChange={(value) => {
            console.log('value');
          }}
          defaultValue='e.g Shampoo'
          fullWidth
        >
          <MenuItem value={'val1'}>Shampoo</MenuItem>
          <MenuItem value={'val2'}>Soap</MenuItem>
          <MenuItem value={'val3'}>Cream</MenuItem>
        </Select>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => navigate(-1)}
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};

import { useTheme } from '@mui/system';

import { Body2 } from '@flyksoft/design/components';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

const categoryData = [
  { title: 'Business Name', description: 'flyksoft' },
  { title: 'Business Email', description: 'mohammadib2024@gmail.com' },
  { title: 'Category Name', description: 'Skin Care' },
  { title: 'Website', description: 'www.test.com' },
  { title: 'Country', description: 'Dubai' },
  { title: 'Currency', description: 'AED' },
];

export const Details = (props: any) => {
  const theme = useTheme();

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
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Details
        </Body2>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
            color: 'black !important',
            p: 1,
            py: 1,
            pl: 2,
            pr: 2,
            fontSize: '16px !important',
          }}
          variant='outlined'
          size='small'
          startIcon={<EditSvg />}
          onClick={() => props.setEditMode(true)}
        >
          Edit
        </Button>
      </Grid>
      {categoryData.map((data) => (
        <Grid item mt={2.5}>
          <Body1
            sx={{
              color: '#808080',
            }}
            fontWeight={600}
            fontSize={16}
            mb={0.5}
          >
            {data.title}
          </Body1>
          <Body2 fontSize={15} fontWeight={500}>
            {data.description}
          </Body2>
        </Grid>
      ))}
    </Grid>
  );
};

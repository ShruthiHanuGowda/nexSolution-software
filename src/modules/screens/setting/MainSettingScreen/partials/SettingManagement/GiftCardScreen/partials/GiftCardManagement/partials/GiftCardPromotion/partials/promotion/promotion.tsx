import { Body2 } from '@flyksoft/design/components';
import {
  Grid,
  Box
} from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { DropMenue } from '@flyksoft/modules/Components';
import { DeleteSvg } from '@flyksoft/icons/svg';

const Promotion_List = [
  {
    title: 'Description',
    desc: 'test',
  },
  {
    title: 'Gift Card Value',
    desc: 'AED 100.00',
  },
  {
    title: 'Sale Price',
    desc: 'AED 50.00',
  },
  {
    title: 'Start Date',
    desc: 'February 6, 2024',
  },
  {
    title: 'End Date',
    desc: 'February 29, 2024',
  },

]

export const Promotion = () => {
  const theme = useTheme();
  const DropMenueItems = [
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
  return (
    <Grid
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
        height: 'fit-content',
      }}
      direction='column'
      mt={4}
    >
      <Grid item sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body2 fontWeight={600} fontSize={20} mt={2}>
          Valentin's Day Special
        </Body2>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <DropMenue items={DropMenueItems} />
        </Box>
      </Grid>
      {Promotion_List.map((promotion) => {
        return <Grid item mt={3}>
          <Body2 sx={{
            color: '#808080'
          }} fontSize={16} fontWeight={500}>
            {promotion.title}
          </Body2>
          <Body2 mt={1} fontSize={15}>
            {promotion.desc}
          </Body2>
        </Grid>
      })}
    </Grid >
  );
};

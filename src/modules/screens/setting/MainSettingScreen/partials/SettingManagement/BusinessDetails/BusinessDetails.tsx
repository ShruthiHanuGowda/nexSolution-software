import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/system';
import { ROUTES } from '@flyksoft/routes/router';
import { Details } from './partials/Details/Details';
import { EditBusinessDetails } from './partials/EditBusinessDetails/EditBusinessDetails';

const categoryData = [
  { title: 'Business Name', description: 'flyksoft' },
  { title: 'Business Email', description: 'mohammadib2024@gmail.com' },
  { title: 'Category Name', description: 'Skin Care' },
  { title: 'Website', description: 'www.test.com' },
  { title: 'Country', description: 'Dubai' },
  { title: 'Currency', description: 'AED' },
];

export const BusinessDetails = () => {
  const [editMode, setEditMode] = useState(false);
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const SideBarItem = [
    'Branches',
    'Phone Numbers',
    'Logo & Branding',
    'TO-DO-List',
    'Expenses',
    'Advanced Setting',
  ];
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <SideBar>
              <Grid container p={2} direction='column'>
                <Body2 fontWeight={600} fontSize={14}>
                  Business Details
                </Body2>
                {SideBarItem.map((item) => {
                  return (
                    <Body2
                      fontWeight={500}
                      fontSize={14}
                      sx={{ color: '#808080' }}
                      mt={3}
                    >
                      {item}
                    </Body2>
                  );
                })}
              </Grid>
            </SideBar>
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Business Details
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Edit business name, website, country, and currency.
            </Body2>
          </Grid>
          {!editMode ? (
            <Details setEditMode={setEditMode} />
          ) : (
            <EditBusinessDetails setEditMode={setEditMode} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

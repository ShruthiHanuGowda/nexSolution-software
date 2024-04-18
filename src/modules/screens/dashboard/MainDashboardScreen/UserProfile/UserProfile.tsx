import { useState } from 'react'
import { Box, H5 } from '@flyksoft/design';
import { Avatar, Grid, Typography } from '@mui/material';
import { Button, ButtonBase, Hidden } from '@mui/material';
import { EditSvg } from '@flyksoft/icons/svg';
import AvatarImg from '../../../../../../public/headerAvatarImg.jpg';
import { Body2 } from '@flyksoft/design';
import { Link, useParams } from 'react-router-dom';
import { useLocation } from 'react-router';
import { Password } from './partials/Password/Password';
import { Preferences } from './partials/Preferences/Preferences';
import { Notificaitons } from './partials/Notifications/Notifications';
import { Services } from './partials/Services/Services';
const SideTabs = ['Password', 'Preferences', 'Notifications', 'Services'];

export const UserProfile = () => {
  const [page, setPage] = useState('');
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const location = useLocation();
  const handlePageClick = (page: string) => {
    setPage(page);

  }
  const handlePageChange = () => {
    switch (page.toLocaleLowerCase()) {
      case 'password':
        return <Password />;
        break;
      case 'preferences':
        return <Preferences />;
        break;
      case 'notifications':
        return <Notificaitons />;
        break;
      case 'services':
        return <Services />;
        break;
      default:
        break;
    }
  }
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { xs: 1.5, lg: 2 },
        pr: { xs: 1.5, lg: 8 },
        pt: { xs: 1.5, lg: 4 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      m={2}

    >
      <Box sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        width: '100%'
      }}>
        <Box sx={{ position: 'relative' }}>
          <Avatar
            sx={{
              width: {
                lg: '136px',
                xs: '84px',
              },
              height: {
                lg: '136px',
                xs: '84px',
              },
            }}
            alt='Remy Sharp'
            src={AvatarImg}
          />
          <ButtonBase
            sx={{
              border: (theme) => `1px solid ${theme.palette.grey[300]}`,
              backgroundColor: (theme) => theme.palette.grey[100],
              boxShadow: (theme) => theme.shadows[19],
              borderRadius: '50%',
              p: 0.8,
              position: 'absolute',
              bottom: 4,
              left: 100,
            }}
          >
            <EditSvg />
          </ButtonBase>

        </Box>
        <Box>
          <Body2 ml={2} fontSize={28} fontWeight={600}>
            Shina Gravand
          </Body2>
          <Body2 ml={2} mt={2} fontSize={20} fontWeight={500}>
            test@gmail.com
          </Body2>
        </Box>
      </Box>
      <Box mt={4} sx={{
        backgroundColor: '#C0C0C0',
        height: '.1rem',
        width: '95%'
      }}>

      </Box>
      <Grid container m={2}>
        <Grid ml={4} lg={4} container direction='column'>
          {SideTabs.map((tab) => (
            <Grid item mb={5}>
              <Typography
                onClick={() => handlePageClick(tab)}
                style={{
                  color: page === tab
                    ? '#101010'
                    : '#808080',
                  fontWeight: page === tab
                    ? 'bold'
                    : 'normal',
                  cursor: 'pointer'
                }}
              >
                {tab}
              </Typography>
            </Grid>
          ))}
        </Grid>
        <Grid lg={7}>
          {handlePageChange()}
        </Grid>
      </Grid>
    </Box>
  );
};

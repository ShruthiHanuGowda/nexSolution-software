import { Body2, Box } from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';
import { Avatar, ButtonBase, Grid, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
// import AvatarImg from '../../../../../../public/headerAvatarImg.jpg';
import { Notificaitons } from './partials/Notifications/Notifications';
import { Password } from './partials/Password/Password';
import { Preferences } from './partials/Preferences/Preferences';
import { Services } from './partials/Services/Services';
const SideTabs = ['Password', 'Preferences', 'Notifications', 'Services'];

const UserProfile = () => {
  const [page, setPage] = useState('Password');
  const [username, setUsername] = useState('');

  useEffect(() => {
    const storedLoginData = localStorage.getItem('loginData');
    if (storedLoginData) {
      const loginData = JSON.parse(storedLoginData);
      setUsername(loginData.username || '');
    }
  }, []);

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
  };
  useEffect(() => {

  }, [page])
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
              backgroundColor: '#808080'
            }}
            alt='User Avatar'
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
            {username}
          </Body2>
          {/* Removed email display */}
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

export default UserProfile;
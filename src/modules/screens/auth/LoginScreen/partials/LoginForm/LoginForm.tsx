import {
  Body2,
  Box,
  Button,
  ButtonBase,
  CheckBox,
  H2,
  InputText
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/system';
import { useLoginMutation } from 'apis/Login/AuthApi';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { globalErrorAtom, globalSuccessAtom, localLoadingAtom } from 'store/jotai/globalAtom';

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [, setError] = useAtom(globalErrorAtom);
  const [, setSuccess] = useAtom(globalSuccessAtom);
  const [loading, setLoading] = useAtom(localLoadingAtom);
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const loginMutation = useLoginMutation();


  const loginHandlerSubmit = () => {
    setLoading(true);
    if (username === "shruthi" && password === "shruthi") {
      localStorage.setItem(
        "loginData",
        JSON.stringify({
          username: "shruthi",
          accessToken: "dummy-token",
          refreshToken: "dummy-refresh-token",
        })
      );
      setLoading(false);
      setSuccess("Successfully Logged in");
      navigate("/en");
    } else {
      setLoading(false);
      setError("Invalid username or password");
    }
    // loginMutation.mutate(
    //   {
    //     username,
    //     password,
    //     device: Math.floor(Math.random() * 1000000).toString(),
    //   },
    //   {
    //     onSuccess: (loginResult) => {
    //       //TODO:remove after migrate to react query

    //       setLoading(false);
    //       setSuccess("Successfully Logged in");
    //       navigate('/en');

    //     },
    //     onError(error, variables, context) {
    //       setError(error.message);
    //       setLoading(false);
    //     },
    //   }
    // );
  };
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        px: isSmallScreen ? 4 : 6,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        pt: { xs: 4, sm: 0 },
      }}
    >
      <H2
        sx={{
          color: (theme) => theme.palette.secondary.main,
          fontWeight: '700',
          mb: 3.5,
        }}
      >
        Login
      </H2>
      <InputText
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        label='username'
        sx={{
          width: { xs: '100%', sm: '100%' }, // 90% width on small screens
        }}
      />
      <InputText
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        InputProps={{
          endAdornment: (
            <ButtonBase
              onClick={() => {
                setShowPassword(!showPassword);
              }}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </ButtonBase>
          ),
        }}
        sx={{
          mt: { xs: 3, sm: 4, lg: 6 } // Correct responsive object syntax
        }}
        label='password'
      />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'center',
          mt: 2,
        }}
      >
        <CheckBox label={<Body2 color='text.secondary'>Remember Me</Body2>} />
        <Box
          sx={{
            a: {
              color: 'primary',
              fontFamily: (theme) => theme.typography.fontFamily,
            },
          }}
        >
          <Link to={ROUTES.AUTH.forgot.href}>Forgot Password?</Link>
        </Box>
      </Box>
      <Button
        loading={loading}
        onClick={() => loginHandlerSubmit()}
        sx={{
          mt: { xs: 4, sm: 6 },
          height: { xs: '50px', sm: '61px' },
          width: '100%',
          '.MuiLoadingButton-loadingIndicator': {
            color: '#fff',

          },
        }}
        fullWidth
        size='large'
        variant='contained'
      >
        Login
      </Button>

    </Box>
  );
};

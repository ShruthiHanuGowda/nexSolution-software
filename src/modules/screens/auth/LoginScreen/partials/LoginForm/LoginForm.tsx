import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useLoginMutation } from 'apis/Login/AuthApi';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setUser } from 'reducers';

import {
  Body2,
  Box,
  ButtonBase,
  CheckBox,
  H2,
  InputText
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';
import { LoadingButton } from '@mui/lab';
import { useAtom } from 'jotai';
import { globalErrorAtom, globalSuccessAtom, localLoadingAtom } from 'store/jotai/globalAtom';


export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [, setError] = useAtom(globalErrorAtom);
  const [, setSuccess] = useAtom(globalSuccessAtom);
  const [loading, setLoading] = useAtom(localLoadingAtom);
  const navigate = useNavigate();

  const loginMutation = useLoginMutation();

  const dispatch = useDispatch();

  const loginHandlerSubmit = () => {
    setLoading(true);
    loginMutation.mutate(
      {
        username,
        password,
        device: Math.floor(Math.random() * 1000000).toString(),
      },
      {
        onSuccess: (loginResult) => {
          //TODO:remove after migrate to react query
          dispatch(setUser(loginResult));
          setLoading(false);
          setSuccess("Successfully Logged in");
          navigate('/en');
          
        },
        onError(error, variables, context) {
          setError(error.message);
          setLoading(false);
        },
      }
    );
  };
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        px: 6,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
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
        sx={{ mt: 6 }}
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
      <LoadingButton 
      loading= {loading}
      onClick={() => loginHandlerSubmit()}
      sx={{
         mt: 6, 
         height: "61px",
         '.MuiLoadingButton-loadingIndicator': {
          color: '#fff',
          
        },
      }}
      fullWidth
      size='large'
      variant='contained'
      >
        {!loading ? "Login" : ""}
      </LoadingButton>

    </Box>
  );
};

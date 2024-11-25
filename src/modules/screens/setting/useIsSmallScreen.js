// useIsSmallScreen.js
import { useMediaQuery } from '@mui/material';

// Custom hook to check if the screen is small (max-width: 600px)
const useIsSmallScreen = () => {
  return useMediaQuery('(max-width:600px)');
};

export default useIsSmallScreen;
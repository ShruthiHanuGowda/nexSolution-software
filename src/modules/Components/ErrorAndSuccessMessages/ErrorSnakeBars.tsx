import { Alert, Snackbar } from "@mui/material";
import { useAtom } from "jotai";
import { globalErrorAtom } from "store/jotai/globalAtom";


function ErrorSnakeBars() {

    const [errorMessage, setMessage] = useAtom(globalErrorAtom);

    const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
      if (reason === 'clickaway') {
        return;
      }
  
      setMessage(null);
    };
    return (
        <Snackbar open={errorMessage? true: false} autoHideDuration={3000} onClose={handleClose}>
            <Alert
                onClose={handleClose}
                severity="error"
                variant="filled"
                sx={{ width: '100%' }}
            >
                {errorMessage}
            </Alert>
        </Snackbar>
    )
}

export default ErrorSnakeBars;
import { Alert, Snackbar } from "@mui/material";
import { useAtom } from "jotai";
import { globalDurationSuccessAtom, globalSuccessAtom } from "store/jotai/globalAtom";

function SuccessSnakeBars() {
    const [successMessage, setMessage] = useAtom(globalSuccessAtom);
    const [duration, _] = useAtom(globalDurationSuccessAtom);

    const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setMessage(null);
    };

    return (
        <Snackbar open={successMessage ? true : false} autoHideDuration={duration || 3000} onClose={handleClose}>
            <Alert
                onClose={handleClose}
                severity="success"
                variant="filled"
                sx={{ width: '100%' }}
            >
                {successMessage}
            </Alert>
        </Snackbar>
    )
}

export default SuccessSnakeBars;
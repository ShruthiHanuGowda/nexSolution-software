import { Box } from '@mui/material';
import { createPortal } from 'react-dom';
import { ThreeCircles } from 'react-loader-spinner';

export default function LoadingComponent() {
    return createPortal(
        <Box sx={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            <ThreeCircles
                visible={true}
                height="100"
                width="100"
                color="#5546a0"
                ariaLabel="three-circles-loading"
                wrapperStyle={{}}
                wrapperClass=""
            />
        </Box>,
        document.body
    );
}

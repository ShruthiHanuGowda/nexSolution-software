import { BASE_URL } from '@flyksoft/helpers/constants';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const GoogleAnalytics = () => {


    const [code, setCode] = useState<string>('');
    const matches = useMediaQuery('(min-width:900px)');
    const navigate = useNavigate();


    const setGoogleAnalytics = async () => {
        const response = await axios.put(`${BASE_URL}/integrations/google-analytics`, {

        });
        if (response.status !== 200) {
            throw new Error(response.statusText);
        }
        return response.data;
    };

    return (
        <Grid
            container
            direction="row"
            sx={{
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Card sx={{ maxWidth: 345 }}>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        Google Analytics
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Use your Google Analytics tracking code to capture online booking traffic data in your Google Analytics account.
                    </Typography>
                </CardContent>
                <CardContent>
                    <TextField id="code" label="Tracking or Measurement ID" variant="outlined" onChange={(e) => {
                        setCode(e.target.value);
                    }} />
                </CardContent>
                <CardActions>
                    <Button onClick={setGoogleAnalytics} size="small">Submit</Button>
                </CardActions>
            </Card>
        </Grid>
    )
};
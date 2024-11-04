import { InputText } from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';

import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const GoogleAnalytics = () => {


    const [code, setCode] = useState<string>('');
    const matches = useMediaQuery('(min-width:900px)');
    const navigate = useNavigate();

    useEffect(() => {
        getGoogleAnalytics();
    }, []);


    const getGoogleAnalytics = async () => {
        const branchInfo = JSON.parse(localStorage.getItem('@selectedBranch'));
        const accessToken = JSON.parse(localStorage.getItem('accessToken'));
        const response = await axios.get(`${BASE_URL}/branch/${branchInfo.id}/googleAnalytics`, {
            headers: {
                token: accessToken,
            },
        });
        if (response.status !== 200) {
            throw new Error(response.statusText);
        }
        if (response.data.googleAnalytics) {
            setCode(response.data.googleAnalytics)
        }

    }

    const setGoogleAnalytics = async () => {
        const branchInfo = JSON.parse(localStorage.getItem('@selectedBranch'));
        const accessToken = JSON.parse(localStorage.getItem('accessToken'));
        const response = await axios.put(`${BASE_URL}/branch/${branchInfo.id}/googleAnalytics`, {
            code: code
        }, {
            headers: {
                token: accessToken,
            },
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
                    <InputText
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        size='small'
                    />
                </CardContent>
                <CardActions>
                    <Button onClick={setGoogleAnalytics} size="small">Submit</Button>
                </CardActions>
            </Card>
        </Grid>
    )
};
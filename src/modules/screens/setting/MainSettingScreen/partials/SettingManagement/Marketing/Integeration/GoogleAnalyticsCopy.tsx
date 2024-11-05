import { InputText } from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { loginResponseAtom } from '../../../../../../../../apis/Login/AuthApi';

export const GoogleAnalytics = () => {
    const branchId = useAtomValue(selectedBranchIdAtom);
    const loginResponse = useAtomValue(loginResponseAtom);

    const [code, setCode] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        // Load the Google Analytics code from local storage when the component mounts
        const storedCode = localStorage.getItem(`googleAnalyticsCode_${branchId}`);
        if (storedCode) {
            setCode(storedCode);
        } else {
            getGoogleAnalytics();
        }
    }, [branchId, loginResponse]); // Added dependencies

    const getGoogleAnalytics = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${BASE_URL}/branch/${branchId}/googleAnalytics`, {
                headers: {
                    token: loginResponse?.accessToken,
                },
            });
            if (response.data.googleAnalytics) {
                setCode(response.data.googleAnalytics);
                // Store fetched code in local storage
                localStorage.setItem(`googleAnalyticsCode_${branchId}`, response.data.googleAnalytics);
            }
        } catch (error) {
            setError("Failed to fetch Google Analytics code.");
        } finally {
            setLoading(false);
        }
    }

    const setGoogleAnalytics = async () => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        try {
            const response = await axios.put(`${BASE_URL}/branch/${branchId}/googleAnalytics`, {
                code: code
            }, {
                headers: {
                    token: loginResponse?.accessToken,
                },
            });
            if (response.status === 200) {
                setSuccessMessage("Google Analytics code updated successfully!");
                // Update local storage with the new code
                localStorage.setItem(`googleAnalyticsCode_${branchId}`, code);
                setCode(''); // Clear input after submission
            }
        } catch (error) {
            setError("Failed to update Google Analytics code.");
        } finally {
            setLoading(false);
        }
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
                    {error && <Typography color="error">{error}</Typography>} {/* Display error */}
                    {successMessage && <Typography color="success">{successMessage}</Typography>} {/* Display success message */}
                </CardContent>
                <CardActions>
                    <Button onClick={setGoogleAnalytics} size="small" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit'}
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    );
};

import { InputText } from '@flyksoft/design/components';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { AnalyticsSvg } from '@flyksoft/icons/svg/common/AnalyticsSvg';
import { CardActions, CardContent, Link, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { loginResponseAtom } from '../../../../../../../../apis/Login/AuthApi';

const GoogleAnalytics = () => {
    const branchId = useAtomValue(selectedBranchIdAtom);
    const loginResponse = useAtomValue(loginResponseAtom);

    const [code, setCode] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        const storedCode = localStorage.getItem(`googleAnalyticsCode_${branchId}`);
        if (storedCode) {
            setCode(storedCode);
        } else {
            getGoogleAnalytics();
        }
    }, [branchId, loginResponse]);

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
        <>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: "30px", marginBottom: "30px" }}>
                <Typography style={{ marginLeft: '-10px' }} gutterBottom variant="h2" component="div">
                    Enable Google Analytics
                </Typography>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                <div style={{
                    border: "1px solid #f1f1f1",
                    width: "600px",
                    height: "auto",
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <AnalyticsSvg style={{ marginRight: '8px', height: '24px', width: '24px' }} />
                        <Typography gutterBottom variant="h5" component="div" style={{ marginBottom: '0px' }}>
                            Google Analytics
                        </Typography>
                    </div>
                    <Typography variant="body2" sx={{ paddingLeft: "60px", paddingTop: "-30px", color: 'text.secondary', marginTop: '-18px' }}>
                        View online booking data in your Google Analytics account.
                    </Typography>
                </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                <div style={{
                    border: "1px solid #f1f1f1",
                    width: "600px",
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px',
                }}>
                    <Typography gutterBottom variant="h5" component="div">
                        Use your Google Analytics tracking code to capture online booking traffic data in your Google Analytics account.
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        This feature sends "events" to your Google Analytics account which can be used to create "goals" for tracking Ad conversions, including support for cross-domain tracking.
                    </Typography>
                    <Typography style={{ marginTop: '20px' }} gutterBottom variant="h6" component="div">
                        Tracking or Measurement ID
                    </Typography>
                    <CardContent style={{ marginLeft: '-17px', marginTop: "-15px", width: "400px" }} >
                        <InputText
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            size='small'
                            sx={{ marginBottom: '10px' }} // Added margin to separate from error/success messages
                        />
                        {error && <Typography color="error">{error}</Typography>}
                        {successMessage && <Typography color="success">{successMessage}</Typography>}
                    </CardContent>
                    <CardActions sx={{ marginTop: '-15px', marginLeft: "-5px" }} >
                        <Button onClick={setGoogleAnalytics} size="small" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit'}
                        </Button>
                    </CardActions>
                    <Typography variant="body2" sx={{ border: "1px solid #f1f1f1", padding: "10px", marginTop: "30px", backgroundColor: "#F5F5F5", color: 'text.secondary' }}>
                        Don't already have a Google Analytics account? <Link
                            href="https://marketingplatform.google.com/about/analytics/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >Click here</Link> to learn how to create one.
                    </Typography>
                </div>
            </div>
        </>
    );
};
export default GoogleAnalytics;
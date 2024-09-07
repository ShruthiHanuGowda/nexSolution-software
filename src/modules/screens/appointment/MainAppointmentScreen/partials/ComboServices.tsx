import {
    Autocomplete,
    Box,
    InputText,
    Paper
} from '@flyksoft/design/components';
import { ListSubheader, Typography } from '@mui/material';
import { useGetComboServiceSearch } from 'apis/settings/combo/comboApis';
import { addMinutes, get24HourTimeFromISOString } from 'helpers/date';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { appintmentTimeAtom, appointmentAtom } from '../MainAppointmentScreen';
import ServiceComponent from './WaitListDrawer/AddServiceMenu/ServiceComponent';

const ComboServices = ({ startTime }) => {
    const [serviceQuery, setServiceQuery] = useState(' ');
    const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
    const [services, setServices] = useState([]);
    const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);
    const branchId = useAtomValue(selectedBranchIdAtom);

    const { data: searchService } = useGetComboServiceSearch(serviceQuery);
    console.log('appointmentInfo', appointmentInfo)
    const serviceList =
        searchService?.results?.map(item => ({
            label: item.name,
            services: item.services,
            discountPercent: item.discountPercent.toFixed(2),
            id: item.id
        })) || [];

    const addService = (service) => {
        const lastService = services[services.length - 1];
        const startAt = lastService
            ? addMinutes(lastService.startAt, lastService.duration)
            : get24HourTimeFromISOString(startTime);
        const newService = { ...service, startAt };
        setServices([...services, newService]);

        setAppointmentInfo(prev => ({
            ...prev,
            services: [...(prev?.services ?? []), newService],
        }));

        setServiceQuery('');
    };

    const handleComboSelect = (combo) => {
        let updatedServices = [...services];
        let previousEnd = get24HourTimeFromISOString(startTime);

        combo.services.forEach(service => {
            const startAt = previousEnd;
            previousEnd = addMinutes(previousEnd, service.duration);
            console.log('combo', combo)
            updatedServices.push({
                combo: combo.id,
                duration: service.duration,
                startAt,
                label: service.serviceName,
                employee: selectedAppintmentTime?.employee,
                service: service.id,
                // price: service?.price?.find((item) => item.branch === branchId)?.price,
                price: service.servicePrice,
                processingTime: undefined
            });

        });

        setServices(updatedServices);

        setAppointmentInfo(prev => ({
            ...prev,
            services: updatedServices,
        }));
    };

    useEffect(() => {
        let newServices = [];
        let previousEnd = get24HourTimeFromISOString(startTime);

        newServices = services.map(service => {
            const startAt = previousEnd;
            previousEnd = addMinutes(previousEnd, service.duration);

            return { ...service, startAt };
        });

        setServices(newServices);

        setAppointmentInfo(prev => ({
            ...prev,
            services: newServices,
        }));
    }, [startTime]);

    return (
        <Box>
            {services.map((service, index) => {
                return (
                    <ServiceComponent
                        key={index}
                        service={service}
                        index={index}
                        services={services}
                        setServices={setServices}
                    />
                );
            })}
            {services.length === 0 && <Autocomplete
                PaperComponent={({ children }) => (
                    <Paper sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}>
                        {children}
                    </Paper>
                )}
                disablePortal
                id="combo-box-demo"
                options={serviceList}
                // groupBy={(option) => option.category}
                getOptionLabel={(option) => option.label}
                renderOption={(props, option) => (
                    <li {...props}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>{option.label}</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>{option.discountPercent}</Typography>
                        </Box>
                    </li>
                )}
                renderGroup={(params) => (
                    <li key={params.key} style={{ backgroundColor: '#F7F7F9' }}>
                        <ul style={{ padding: 0, paddingLeft: '16px', backgroundColor: '#F7F7F9' }}>
                            <Box>
                                <ListSubheader sx={{ padding: 0, backgroundColor: '#F7F7F9' }}>{params.group}</ListSubheader>
                            </Box>
                            {params.children}
                        </ul>
                    </li>
                )}
                sx={{
                    mt: 2,
                    px: { lg: 3, xs: 4 },
                    alignContent: 'center',
                    '& .MuiInputBase-input': {
                        fontWeight: '500 !important',
                        fontSize: '14px',
                    },
                    '& .MuiOutlinedInput-root': {
                        padding: 0,
                        paddingLeft: '8px',
                    },
                    '& .MuiTypography-root': {
                        fontSize: '14px',
                        fontWeight: 600,
                    },
                }}
                onChange={(event, newValue) => {
                    if (newValue) {
                        handleComboSelect(newValue);
                    }
                }}
                renderInput={(params) => (
                    <InputText
                        {...params}
                        value={serviceQuery}
                        onChange={(e) => setServiceQuery(e.target.value)}
                        placeholder="Search combo..."
                        sx={{
                            '& .MuiAutocomplete-endAdornment': {
                                display: 'none',
                            },
                        }}
                    />
                )}
            />}
        </Box>
    );
};

export default ComboServices;

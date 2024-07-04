import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetSearchServiceQuery } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  InputText,
} from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';

import { waitlistFilterAtom } from '../WaitListDrawer';

import ServiceComponent from './AddServiceMenu/ServiceComponent';

const AddServiceMenu = () => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [services, setServices] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

  const { data: searchService } = useGetSearchServiceQuery(serviceQuery);

  const { t } = useTranslation();

  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, service: service.id })) || [];

  const addService = (service) => {
    setServices([...services, service]);
    setServiceQuery(' ');
    setShowAutocomplete(false);
  };

  useEffect(() => {
    if (services.length > 0) {
      setWaitlistFilter({
        ...waitlistFilter,
        services: services,
      });
    }
  }, [services]);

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
      {showAutocomplete || services.length === 0 ? (
        <Autocomplete
          disablePortal
          // value={serviceList.find((item) => item.id === service)?.label}
          id='combo-box-demo'
          options={serviceList}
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
              setShowAutocomplete(false);
              addService(newValue);
            }
          }}
          renderInput={(params) => (
            <InputText
              {...params}
              value={serviceQuery}
              onChange={(e) => setServiceQuery(e.target.value)}
              placeholder={t('Search service')}
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
        />
      ) : (
        services.length > 0 && (
          <Box
            display='flex'
            sx={{ mt: 1, pl: 3, pt: 1 }}
            flexDirection='row'
            onClick={() => setShowAutocomplete(true)}
          >
            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
            >
              {t('Add Service')}
            </Body2>
          </Box>
        )
      )}
    </Box>
  );
};

export default AddServiceMenu;

import { useGetAllServicesQuery } from 'apis/Service/serviceApis';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Button, InputText } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSvg, SearchSvg } from '@flyksoft/icons/svg';

import { SideBarSectionSub } from './partials';

const SideBarSectionsArray = () => {
  const [query, setQuery] = useState('');
  const { data } = useGetAllServicesQuery(query);
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
      <Grid item container alignItems='start' justifyContent='start'
      sx={{
        overflowY: "scroll",
        height: 'calc(100vh - 135px)',
      }}
      >
        <Grid item alignItems='start' justifyContent='start'>

      
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 1,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '18px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          startIcon={<AddSvg />}
          onClick={() => navigate('add-service')}
        >
          {t('Add Service')}
        </Button>
        <InputText
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          size='tiny'
          sx={{
            width: '100%',
            '& .MuiInputBase-root': {
              borderRadius: (theme) => theme.spacing(1.9),
              backgroundColor: (theme) => theme.palette.background.paper,
              boxShadow: (theme) => theme.shadows[11],
              '& input ': {
                padding: '8px 16px',
              },
            },
            marginBottom: '24px',
          }}
          placeholder={t('Search service')}
          InputProps={{
            endAdornment: <SearchSvg />,
          }}
        />
        </Grid>

        {data?.results?.map((category) => (
          <SideBarSectionSub
            key={category.name}
            category={category}
          ></SideBarSectionSub>
        ))}

    </Grid>
  );
};

export default SideBarSectionsArray;

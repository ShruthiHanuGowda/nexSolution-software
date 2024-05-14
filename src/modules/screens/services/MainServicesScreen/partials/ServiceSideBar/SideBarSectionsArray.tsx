import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetServicesQuery } from 'apis/Service/serviceApis';

import { Button, InputText } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSvg, SearchSvg } from '@flyksoft/icons/svg';

import { SideBarSectionSub } from './partials';

const SideBarSectionsArray = () => {
  const [query, setQuery] = useState('');
  const { data } = useGetServicesQuery(query);
  const navigate = useNavigate();

  return (
    <Grid item>
      <Grid container alignItems='center' justifyContent='center'>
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
          Add Service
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
          placeholder='Search service'
          InputProps={{
            endAdornment: <SearchSvg />,
          }}
        />
      </Grid>
      {data?.results
        ?.slice(0, -1)
        ?.map((category) => (
          <SideBarSectionSub
            key={category.name}
            category={category}
          ></SideBarSectionSub>
        ))}
    </Grid>
  );
};

export default SideBarSectionsArray;

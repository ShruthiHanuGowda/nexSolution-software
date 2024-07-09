import { useTranslation } from 'react-i18next';

import { Box } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';

export const CampaignDrawerAndFilter = ({ query, handleSetQuery }) => {
  const { t } = useTranslation();
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mb={4}
        ml={4}
        mt={6}
      >
        <Box>
          <InputText
            size='tiny'
            sx={{
              width: '368px',
              '& .MuiInputBase-root': {
                borderRadius: (theme) => theme.spacing(1.9),
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            value={query}
            onChange={(e) => {
              handleSetQuery(e.target.value);
            }}
            placeholder={t('Search by name or phone number')}
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
        </Box>
      </Box>
    </>
  );
};

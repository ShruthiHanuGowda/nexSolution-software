import { Box } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { SearchSvg } from '@flyksoft/icons/svg';
import { FC } from 'react';

interface GiftCardFilterProps {
  search: string | undefined;
  onChange: (e: any) => void;
}

export const GiftCardFilter: FC<GiftCardFilterProps> = ({
  search,
  onChange,
}) => {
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
            value={search}
            placeholder='Search by name or phone number'
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
            onChange={onChange}
          />
        </Box>
      </Box>
    </>
  );
};

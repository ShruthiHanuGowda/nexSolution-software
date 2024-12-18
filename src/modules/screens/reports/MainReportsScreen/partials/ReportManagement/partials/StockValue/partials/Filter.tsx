import { AppContext } from '@flyksoft/app/App';
import { Body2, Box, Grid, InputText } from '@flyksoft/design';
import { SearchSvg } from '@flyksoft/icons/svg';
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useContext,
  useRef
} from 'react';
import { useTranslation } from 'react-i18next';
// import { DateMenu } from '../../../SalesReport/partials/Filter/DateMenu';

interface FilterProps {
  filterValue: Dispatch<SetStateAction<any>>;
  singleDate?: boolean;
}

export const Filter: FunctionComponent<FilterProps> = (props) => {
  const { query, setQuery }: any = useContext(AppContext);
  const boxRef = useRef();
  const { t } = useTranslation();
  return (
    <Grid
      container
      p={2}
      lg={12}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      direction='row'
      mt={4}
      mb={2}
      gap={2}
    >
      <Grid lg={4}>
        <Box ref={boxRef}>
          <InputText
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            size='tiny'
            sx={{
              maxWidth: '450px',
              paddingLeft: "15px",
              flexGrow: 1, // Allow input to grow and fill available space
              '& .MuiInputBase-root': {
                borderRadius: (theme) => theme.spacing(1.9),
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            placeholder={t('Search stock')}
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
            inputProps={{
              'aria-label': t('Search service'), // Accessibility improvement
            }}
          />
        </Box>
      </Grid>

      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
      </Grid>
    </Grid>
  );
};

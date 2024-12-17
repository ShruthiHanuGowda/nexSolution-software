import { AppContext } from '@flyksoft/app/App';
import { Box, Grid, InputText } from '@flyksoft/design';
import { styled } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
// import { useGetStockQuery } from 'apis/Service/serviceApis';
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useContext,
  useRef
} from 'react';
import { useTranslation } from 'react-i18next';

interface FilterProps {
  filterValue: Dispatch<SetStateAction<any>>;
  singleDate?: boolean;
}
const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
    border: 'none',
    boxShadow: 'none',
  },
});

export const Filter: FunctionComponent<FilterProps> = (props) => {
  const { serviceQuery, setServiceQuery }: any = useContext(AppContext);
  const boxRef = useRef();
  const { t } = useTranslation();
  // const { data: searchStock } = useGetStockQuery(serviceQuery);

  // console.log("searchStock", searchStock?.results)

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
        <Box ref={boxRef} sx={{ paddingTop: "28px" }}>
          {/* <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            {t('Date')}
          </Body2> */}
          <InputText
            // {...params}
            value={serviceQuery}
            onChange={(e) => setServiceQuery(e.target.value)}
            placeholder={t('Search stock')}
            sx={{
              '& .MuiAutocomplete-endAdornment': {
                display: 'none',
              },
              '& .MuiInputBase-root': {
                height: '40px', // Set the height of the input field itself
              },
            }}
          />
        </Box>
      </Grid>
      {/* 
      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <Button
          variant='contained'
          size='small'
          onClick={() => {
            // if (props.singleDate) {
            //   props.filterValue({
            //     date: date.startDate,
            //   });
            // } else {
            //   props.filterValue({
            //     startDate: date.startDate,
            //     endDate: date.endDate,
            //   });
            // }
          }}
        >
          {t('Generate')}
        </Button>
      </Grid> */}
    </Grid>
  );
};

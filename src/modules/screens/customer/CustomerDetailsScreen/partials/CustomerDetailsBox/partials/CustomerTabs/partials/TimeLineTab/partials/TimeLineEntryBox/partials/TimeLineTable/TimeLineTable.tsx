import {
  Body2,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ShowSvg } from '@flyksoft/icons/svg/common/ShowSvg';
import { Box } from '@flyksoft/design/components/importer';
export const TimeLineTable = (props) => {
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              fontSize: '16px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Note</TableCell>
            <TableCell>Created Date</TableCell>
            <TableCell>Details</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '16px',
                fontWeight: '600',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          <TableRow
            onClick={() => console.log('hello')}
            sx={{
              cursor: 'pointer',
              '& tr:last-child(1)': {
                border: 'none',
              },
            }}
            key={'1'}
          >
            <TableCell scope='row'>This is a Lorem Ipsum text...</TableCell>
            <TableCell>02/10/2024</TableCell>
            <TableCell>
              <Box
                display='flex'
                sx={{ mt: 1, aligntItems: 'center', justifyContent: 'center' }}
                flexDirection='row'
              >
                <ShowSvg
                  style={{
                    cursor: 'pointer',
                    width: 14,
                    height: 12,
                    marginTop: 5,
                  }}
                  onClick={() => props.openDrawer()}
                />{' '}
                <Body2
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    color: (theme: any) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                  onClick={() => props.openDrawer()}
                >
                  view
                </Body2>
              </Box>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

import { atom, useSetAtom } from 'jotai';

import {
  Body2,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { Box } from '@flyksoft/design/components/importer';
import { ShowSvg } from '@flyksoft/icons/svg/common/ShowSvg';

export const currentTimeLineNoteAtom = atom<string>('');

export const TimeLineTable = (props) => {
  const setCurrentTimeLineNote = useSetAtom(currentTimeLineNoteAtom);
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
            <TableCell scope='row'>{props?.timeLine?.note}</TableCell>
            <TableCell>{props?.timeLine?.date}</TableCell>
            <TableCell align='center'>
              <Box
                display='flex'
                sx={{
                  mt: 1,
                  justifyContent: 'start',
                }}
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
                  onClick={() => {
                    props.openDrawer();
                    setCurrentTimeLineNote(props?.timeLine?.id);
                  }}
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

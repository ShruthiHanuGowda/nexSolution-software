import { Fragment, FunctionComponent } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '@mui/material';
import { useToggleBranchActivation } from 'apis/settings/Business/branch';
import { joinPhonePrefixAndNumber } from 'helpers/phone';
import { TBranch } from 'types/business';

import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { ROUTES } from '@flyksoft/routes/router';

import BranchDataRow from './branch-item/BranchDataRow';

interface Props {
  branch: TBranch;
}

const BranchItem: FunctionComponent<Props> = ({ branch }) => {
  const theme = useTheme();
  const { toggleBranchActivation, isLoading } = useToggleBranchActivation();

  const handleToggleActivation = async () => {
    toggleBranchActivation({ branchID: branch.id, isActive: !branch.isActive });
  };

  return (
    <Grid item>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          border: (theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme) => theme.palette.background.paper,
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
        mb={2}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                disabled={isLoading}
                checked={branch.isActive}
                onClick={handleToggleActivation}
              />
            }
            label={branch.name}
          />
          {branch.isActive && (
            <Link
              to={`${ROUTES.SETTING_EDIT_BRANCHES.main.href}?id=${branch.id}`}
            >
              <Button
                sx={{
                  borderRadius: (theme) => theme.spacing(1.5),
                  backgroundColor: (theme) => theme.palette.background.paper,
                  border: (theme) =>
                    `1px solid ${theme.palette.grey[400]} !important`,
                  color: 'black !important',
                  p: 1,
                  py: 1,
                  pl: 2,
                  pr: 2,
                  fontSize: '16px !important',
                }}
                variant='outlined'
                size='small'
                startIcon={<EditSvg />}
              >
                Edit
              </Button>
            </Link>
          )}
        </Grid>
        {branch.isActive && (
          <Fragment>
            <BranchDataRow title='Address' value={branch.address} />
            <BranchDataRow title='Email' value={branch.email} />
            <BranchDataRow
              title='Phone Number'
              value={joinPhonePrefixAndNumber(branch.phone)}
            />
            <BranchDataRow
              title='Service tax rate'
              value={branch.serviceTax || 0}
            />
            <BranchDataRow
              title='Product tax rate'
              value={branch.productTax || 0}
            />
          </Fragment>
        )}
      </Grid>
    </Grid>
  );
};

export default BranchItem;

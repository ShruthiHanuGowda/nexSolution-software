import {
  Button,
  InputText,
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useAddResourceGroup, useEditResourceGroup, useGetResourceGroupDetails } from 'apis/settings/Resources/Resources';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router-dom';
interface IAddEditGroupPage {
  edit: boolean;
}

export const AddGroupPage: React.FC<IAddEditGroupPage> = (props) => {
  const theme = useTheme();
  const [group, setGroup] = useState('');
  const [isError, setIsError] = useState(false);
  let { id } = useParams();
  const navigate = useNavigate();
  const { addResourceGroupHandler, isLoading, isSuccess } = useAddResourceGroup();
  const { data: resourceDetail, isLoading: detailIsLoading, isSuccess: detailIsSuccess } = useGetResourceGroupDetails(id);
  const { editResourceGroupHandler, isLoading: editIsLoading, isSuccess: editIsSuccess } = useEditResourceGroup(resourceDetail?.id)

  const submitAddResGrp = () => {
    if (!group) {
      setIsError(true);
      return
    }
    if (props.edit) {
      editResourceGroupHandler(group)
      return
    } else {
      addResourceGroupHandler(group)
    }
  }
  useEffect(() => {
    if (resourceDetail) {
      setGroup(resourceDetail?.name)
    }
  }, [resourceDetail])
  useEffect(() => {
    if (isSuccess || editIsSuccess) {
      navigate(-1)
    }
  }, [isSuccess, editIsSuccess])

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      ml={4}
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {props?.edit ? "Edit Resource Group" : "New Resource Group"}
        </Body2>
      </Grid>
      {detailIsLoading ? <Skeleton /> : <Grid item mt={4}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 500,
          }}
          fontSize={13}
          mb={1}
        >
          Group Name
        </Body2>
        <InputText
          value={group}
          onChange={(e) => { setIsError(false); setGroup(e.target.value) }}
          onBlur={() => setIsError(false)}
          size='small'
          placeholder='Enter group name'
        />
        {isError && <ErrorTitle>
          group name required
        </ErrorTitle>}
      </Grid>}
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          disabled={isLoading || editIsLoading}
          onClick={submitAddResGrp}
        >
          {props.edit ? "Save" : "Create"}
        </Button>
      </Box>
    </Grid>
  );
};

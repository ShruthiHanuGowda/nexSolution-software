import React, { useState } from 'react';
import { Body2, Box, ButtonBase, Grid, Button } from '@flyksoft/design';
import { CloseSvg, SearchSvg } from '@flyksoft/icons/svg';
import {
  InputText,
} from '@flyksoft/design';
import { SelectMultipleChoice } from '@flyksoft/modules/Components/SelectMultipleChoice/SelectMultipleChoice';

interface IAddItemModalProps {
  onClose: () => void;
  title: string;
}

export const AddItemModal: React.FC<IAddItemModalProps> = (props) => {
  const [optionsOfFirstGroup, setOptionsOfFirstGroup] = useState([{ id: 1, value: 'Long Cut', checked: false }, { id: 2, value: 'Short cut', checked: false },]);
  const handleFirstGroupChange = (id) => {
    setOptionsOfFirstGroup((prevState) => {
      return prevState.map((option) => {
        if (option.id === id) {
          return {
            ...option,
            checked: !option.checked
          }
        } else {
          return option
        }
      })
    })
  }
  const handleSelectAllOptions = () => {
    setOptionsOfFirstGroup((prevState) => {
      return prevState.map((option) => {
        return { ...option, checked: true }
      })
    })
  }

  const handleDeSelectAllOptions = () => {
    setOptionsOfFirstGroup((prevState) => {
      return prevState.map((option) => {
        return { ...option, checked: false }
      })
    })
  }
  return (
    <Box
      sx={{
        position: 'absolute' as const,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 670,
        backgroundColor: '#101010CC',
        bgcolor: 'background.paper',
        borderRadius: (theme) => theme.spacing(3.5),
        boxShadow: 24,
        p: 4,
        pb: 10,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Grid sx={{ width: '400px' }} container direction="column" alignItems={"center"}>
        <ButtonBase sx={{
          position: 'absolute',
          top: '1rem',
          right: '1rem'
        }}
          onClick={() => props.onClose()}
        >
          <CloseSvg />
        </ButtonBase>
        <Grid item lg={12} mt={2}>
          <Body2 sx={{ textAlign: 'center' }} fontSize={600} fontSize={28}>
            {props.title}
          </Body2>
        </Grid>
        <Grid lg={12} sx={{ width: '100%' }} item mt={4}>
          <InputText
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
            }}
            placeholder='Search by Service'
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
        </Grid>
        <Grid lg={12} mt={2} item sx={{ display: 'flex', flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
          <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
            Service Category
          </Body2>
          <Body2>
            Create Group
          </Body2>
        </Grid>
        <Grid lg={12} mt={2} sx={{
          width: '100%', border: 'none', '& .MuiInputBase-root': {
            border: 'none'
          }
        }} item>
          <SelectMultipleChoice
            options={optionsOfFirstGroup}
            onChange={(id: number) => handleFirstGroupChange(id)}
            title="Haircuts"
            selectAll={() => handleSelectAllOptions()}
            deSelectAll={() => handleDeSelectAllOptions()}
          />
        </Grid>
        <Box mt={8} sx={{ width: '100%', display: 'flex', justifyContent: 'space-around', gap: 2 }}>
          <Button sx={{ px: 8 }} variant='outlined' onClick={() => props.onClose()}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 8 }}
            variant='contained'
            onClick={() => console.log('')}
          >
            Add
          </Button>
        </Box>
      </Grid>
    </Box>
  )
}
import React, { useEffect, useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useUpdateLineUp } from 'apis/settings/advanceSetting/useAdvanceSettingApi';
import { useGetBranchDisplayPreferencesQuery } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { SwapSvg } from '@flyksoft/icons/svg/common/SwapSvg';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
interface IStartOfWeek {
  isLoading: boolean;
  startOfWeek: string | undefined;
}

export const EmployeesOrder: React.FC<IStartOfWeek> = (props) => {
  const { data: preferencesData } = useGetBranchDisplayPreferencesQuery();

  const getEmployeesOrders = () =>
    preferencesData?.employeeLineUp
      ?.sort((a, b) => a.order - b.order)
      .map((item) => ({
        id: item?.id,
        name: item?.name,
        order: item?.order,
      }));

  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
  };

  const grid = 8;

  const getItemStyle = (isDragging, draggableStyle) => ({
    userSelect: 'none',
    padding: grid * 2,
    margin: `0 0 ${grid}px 0`,
    border: '1px solid #E0E0E0',
    borderRadius: '10px',
    background: isDragging ? '#E6E6FA' : 'white',
    ...draggableStyle,
  });

  const getListStyle = (isDraggingOver) => ({
    background: isDraggingOver ? '#E0E0E0' : 'white',
    padding: grid,
  });
  const { t } = useTranslation();
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [items, setItems] = useState(getEmployeesOrders());

  const updateEmployees = useUpdateLineUp();

  const handleOnSave = () => {
    const updatedEmployees = items.map((item, index) => ({
      id: item.id,
      order: index + 1,
    }));

    updateEmployees.mutateAsync(updatedEmployees);
    setEditMode(false);
  };

  useEffect(() => {
    if (preferencesData) {
      setItems(getEmployeesOrders());
    }
  }, [preferencesData]);
  const onDragEnd = (result) => {
    // dropped outside the list
    if (!result.destination) {
      return;
    }

    const newItems = reorder(
      items,
      result.source.index,
      result.destination.index
    );

    setItems(newItems);
  };

  return (
    <Grid
      item
      p={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '650px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Website employee lineup')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'This is the order of employees that will appear on your flyksoft webpage under the employee tab.'
          )}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        {props.isLoading ? (
          <Skeleton />
        ) : (
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            {t('Employee display order')}
          </Body2>
        )}
        {editMode ? (
          <Grid item lg={12} mt={2}>
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId='droppable'>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={getListStyle(snapshot.isDraggingOver)}
                  >
                    {items?.map((item, index) => (
                      <Draggable
                        key={item.id}
                        draggableId={item.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={getItemStyle(
                              snapshot.isDragging,
                              provided.draggableProps.style
                            )}
                          >
                            <Box
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              {item.name}
                              <SwapSvg />
                            </Box>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setEditMode(false)}>
                {t('Cancel')}
              </Button>
              <Button sx={{ px: 4 }} variant='contained' onClick={handleOnSave}>
                {t('Save')}
              </Button>
            </Box>
          </Grid>
        ) : (
          <Body2 mt={1} fontSize={15} fontWeight={500}>
            {preferencesData?.employeeLineUp
              ?.map((item) => item.name)
              .join(', ')}
          </Body2>
        )}
      </Grid>
    </Grid>
  );
};

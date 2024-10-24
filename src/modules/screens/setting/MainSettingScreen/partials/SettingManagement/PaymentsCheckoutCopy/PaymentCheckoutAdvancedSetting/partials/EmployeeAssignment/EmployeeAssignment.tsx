import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  QueryObserverResult,
  RefetchOptions,
  RefetchQueryFilters,
} from 'react-query';
import { useTheme } from '@mui/system';
import {
  getAdvancedSettingResult,
  updateemployeeAssignments,
} from 'apis/settings/advanceSetting/advanceSettingApi';

import { Grid } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';

interface IEmployeeAssigns {
  name: string;
  enabled: boolean;
}
interface IConvertedData {
  services: boolean;
  products: boolean;
  giftCards: boolean;
  packages: boolean;
}
interface EmployeeAssignmentProps {
  data: getAdvancedSettingResult['employeeAssignments'];
  advanceSettingRefetch: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>;
}

export const EmployeeAssignment: FC<EmployeeAssignmentProps> = ({
  data,
  advanceSettingRefetch,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [employeeAssigns, setEmployeeAssigns] = useState<IEmployeeAssigns[]>([
    { name: 'Services', enabled: false },
    { name: 'Products', enabled: false },
    { name: 'GiftCards', enabled: false },
    { name: 'Packages', enabled: false },
  ]);

  useEffect(() => {
    if (data) {
      setEmployeeAssigns([
        { name: 'Services', enabled: data.services },
        { name: 'Products', enabled: data.products },
        { name: 'GiftCards', enabled: data.giftCards },
        { name: 'Packages', enabled: data.packages },
      ]);
    }
  }, [data]);

  const convertData = (): IConvertedData => {
    const initialData: IConvertedData = {
      services: false,
      products: false,
      giftCards: false,
      packages: false,
    };

    const convertedData = employeeAssigns.reduce((acc, item) => {
      switch (item.name.toLowerCase()) {
        case 'services':
          acc.services = item.enabled;
          break;
        case 'products':
          acc.products = item.enabled;
          break;
        case 'giftcards':
          acc.giftCards = item.enabled;
          break;
        case 'packages':
          acc.packages = item.enabled;
          break;
        default:
          break;
      }
      return acc;
    }, initialData);

    return convertedData;
  };
  const deepEqual = (obj1: any, obj2: any): boolean => {
    if (obj1 === obj2) {
      return true;
    }

    if (
      typeof obj1 !== 'object' ||
      obj1 === null ||
      typeof obj2 !== 'object' ||
      obj2 === null
    ) {
      return false;
    }

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) {
      return false;
    }

    for (const key of keys1) {
      if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
        return false;
      }
    }

    return true;
  };

  const updateEmployeeAssignmentFunction = async () => {
    const requestData = await convertData();
    if (deepEqual(requestData, data)) {
      await updateemployeeAssignments(requestData);
      await advanceSettingRefetch();
    }
  };

  useEffect(() => {
    updateEmployeeAssignmentFunction();
  }, [employeeAssigns]);

  return (
    <Grid
      item
      p={'32px'}
      mb={2}
      lg={11}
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
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Require Employee Assignments')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'This setting makes employee assignments mandatory for certain types of sale items on every checkout. It can be helpful to reduce potential mistakes.'
          )}
        </Body2>
      </Grid>
      <Grid item>
        <Body2 mt={3} sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t('Require Employee Assignments for')}:
        </Body2>
      </Grid>
      <Grid container direction='column'>
        {employeeAssigns.map((emp) => {
          return (
            <Grid item mt={3}>
              <FormControlLabel
                sx={{
                  marginTop: ' .5rem',
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    defaultChecked={true}
                    sx={{ mr: 2 }}
                    size='medium'
                    checked={emp.enabled}
                    onChange={() =>
                      setEmployeeAssigns((prevState) => {
                        return prevState.map((pre) => {
                          if (pre.name === emp.name) {
                            return { ...pre, enabled: !pre.enabled };
                          } else {
                            return pre;
                          }
                        });
                      })
                    }
                  />
                }
                label={t(emp.name)}
              />
            </Grid>
          );
        })}
      </Grid>
    </Grid>
  );
};

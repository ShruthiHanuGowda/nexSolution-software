import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@mui/material';

import { Box, List, Subtitle1 } from '@flyksoft/design/components';
import { EditSvg } from '@flyksoft/icons/svg';

import { AddEmployee } from '../../../AddEmployee';

import { EmployeeInfoUserDetails } from './partials';

export type EmployeeInfoDetailsType = {
  employeeDetails: {
    birthday?: string;
    category: {
      id: string;
      name: string;
      
    };
    directLink: string;
    displayName?: string;
    email: string;
    employeeSince: string;
    enableInOnlineBooking: boolean;
    enableLocation: boolean;
    firstName: string;
    gender?: 'female'|'male'|'nonBinary';
    id: string;
    image: string;
    isServiceProvider: boolean;
    lastName: string;
    phone: {
      number: string;
      prefix: string;
    };
    requireACreditCardInOnline: boolean;
    timeClockPin?: string;
    userType?: string;
  
  };
  employeeId: string;
};

export const EmployeeInfoDetails: React.FC<EmployeeInfoDetailsType> = ({
  employeeDetails,
  employeeId,
}) => {
  const { t } = useTranslation();
  const [editMode, setEditMode] = useState(false);
  return (
    <>
      {!editMode ? (
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRadius: (theme) => theme.spacing(3),
            border: (theme) => `1px solid ${theme.palette.grey[300]}`,
            boxShadow: (theme) => theme.shadows[17],
            p: 4,
            pb: 0,
            flex: 1,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Subtitle1>{t('Details')}</Subtitle1>
            <Button
              onClick={() => setEditMode(true)}
              sx={{
                borderColor: (theme) => theme.palette.grey[300] + '!important',
                boxShadow: '0px 2px 10px 0px #E0E0E066',
              }}
              startIcon={<EditSvg />}
            >
              {t('Edit')}
            </Button>
          </Box>
          <List
            sx={{
              pt: 3,
              '& li': {
                pb: 2.5,
                pt: 0,
              },
              '& p': {
                color: (theme) => theme.palette.text.secondary,
              },
            }}
          >
            <EmployeeInfoUserDetails
              title={t('Email')}
              desc={employeeDetails?.email??''}
            />
            <EmployeeInfoUserDetails
              title={t('User Type')}
              desc={employeeDetails.userType??''}
            />
            <EmployeeInfoUserDetails
              title={t('Is service provider')}
              desc={employeeDetails.isServiceProvider ? 'true' : 'false'}
            />
            <EmployeeInfoUserDetails
              title={t('Online booking direct link')}
              desc={employeeDetails.directLink}
            />
          </List>
        </Box>
      ) : (
        <AddEmployee
          edit={true}
          employeeDetails={employeeDetails}
          employeeId={employeeId}
          onCancel={() => setEditMode(false)}
          onEditSuccess={() => setEditMode(false)}
        />
      )}
    </>
  );
};

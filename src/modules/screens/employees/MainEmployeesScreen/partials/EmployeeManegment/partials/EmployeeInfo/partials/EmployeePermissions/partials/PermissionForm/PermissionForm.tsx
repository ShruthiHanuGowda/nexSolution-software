import { React, useState, useEffect } from 'react';
import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';

type PermissionFormType = {
  manageFormTemplates: boolean;
  viewAllFormSubmissions: boolean;
  viewIndividualFormSubmissions: boolean;
};

export const PermissionForm: React.FC<PermissionFormType> = ({ perms }) => {
  const [manageFormTemplates, setManageFormTemplates] = useState(false);
  const [viewAllFormSubmissions, setViewAllFormSubmissions] = useState(false);
  const [viewIndividualFormSubmissions, setViewIndividualFormSubmissions] =
    useState(false);
  useEffect(() => {
    setManageFormTemplates(perms?.manageFormTemplates);
    setViewAllFormSubmissions(perms?.viewAllFormSubmissions);
    setViewIndividualFormSubmissions(perms?.viewIndividualFormSubmissions);
  }, [perms]);
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: 2,
        p: 4,
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Form</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={manageFormTemplates}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view individual form submissions
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                View form submissions attached to appointments that are visible
                to this person. Does not grant access to the Form Submission
                screen.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewAllFormSubmissions}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view all form submissions
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Grants access to the Form Submission screen.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewIndividualFormSubmissions}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage form templates
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create and modify form templates via the Setting screen.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { AdvancedSettingContent } from '../AdvancedSetting/AdvancedSettingContent';
import { BranchesContent } from '../Branches/BranchesContent';
import { BusinessDetailsContent } from '../BusinessDetails/BusinessDetailsContent';
import { ExpensesContent } from '../Expenses/ExpensesContent';
import { LogoAndBrandingContent } from '../LogoAndBranding/LogoAndBrandingContent';
import { ToDoListContent } from '../ToDoList/ToDoListContent';

export const BusinessSetupSideBar = ({ isSmallScreen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedItem, setSelectedItem] = useState(null);
  const [expandedItem, setExpandedItem] = useState(null);
  const SideBarItem = [
    {
      title: t('Business Details'),
      url: ROUTES.SETTING_BUSSINES_DETAILS.main.href,
    },
    { title: t('Branches'), url: ROUTES.SETTING_BRANCHES.main.href },
    // { title: 'Phone Numbers', url: ROUTES.SETTING_PHONE_NUMBERS.main.href },
    {
      title: t('Logo & Branding'),
      url: ROUTES.SETTING_LOGO_AND_BRANDING.main.href,
    },
    { title: t('TO-DO-List'), url: ROUTES.SETTING_TODO_LIST.main.href },
    { title: t('Expenses'), url: ROUTES.SETTING_EXPENSES.main.href },
    {
      title: t('Advanced Setting'),
      url: ROUTES.SETTING_ADVANCED_SETTING.main.href,
    },
  ];

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  const handleItemClick = (item) => {
    navigate(item.url);
    if (item.title === selectedItem) {
      // If the same item is clicked, just toggle its visibility
      setExpandedItem((prev) => (prev === item.url ? null : item.url));
    } else {
      // Set the new item and make sure the content is visible
      setSelectedItem(item.title);
      setExpandedItem(item.url);
      navigate(item.url); // This assumes you want to navigate when switching
    }
  };

  return (
    <SideBar >
      <Grid container p={2} direction='column' sx={{
        width: isSmallScreen ? '300px' : 'auto',
        transition: 'width 0.3s ease',
        height: 'auto',
        display: 'flex',
        flexDirection: 'column'
      }} >
        {SideBarItem.map((item) => {
          const isExpanded = expandedItem === item.url;
          return (
            <div key={item.url} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <Body2
                key={item.url}
                fontWeight={isActive(item.url) ? 600 : 500}
                fontSize={14}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flex: 1,
                  width: '100%',
                  color: isActive(item.url) ? '#101010' : '#808080',
                  cursor: 'pointer',
                }}
                mt={3}
                onClick={() => handleItemClick(item)}
              >
                {item.title}
                {isSmallScreen && (
                  isExpanded ? (
                    <KeyboardArrowDownIcon sx={{ marginLeft: 5 }} />  // Add expand icon with margin
                  ) : (
                    <KeyboardArrowRightIcon sx={{ marginLeft: 5 }} />
                  )
                )}
              </Body2>
              {isSmallScreen && isExpanded && selectedItem === item.title && (
                <>
                  {item.title === t('Business Details') && <BusinessDetailsContent isSmallScreen={isSmallScreen} />}
                  {item.title === t('Branches') && <BranchesContent isSmallScreen={isSmallScreen} />}
                  {item.title === t('Logo & Branding') && <LogoAndBrandingContent isSmallScreen={isSmallScreen} />}
                  {item.title === t('TO-DO-List') && <ToDoListContent isSmallScreen={isSmallScreen} />}
                  {item.title === t('Expenses') && <ExpensesContent isSmallScreen={isSmallScreen} />}
                  {item.title === t('Advanced Setting') && <AdvancedSettingContent isSmallScreen={isSmallScreen} />}
                </>
              )}
            </div>
          );
        })}
      </Grid>
    </SideBar>
  );
};

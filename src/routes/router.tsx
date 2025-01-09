import { lazy } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';

import { accessRoutes, defineRoutes } from '@flyksoft/helpers';
import {
  AppointmentSvg,
  CustomerSvg,
  DashboardHomeSvg,
  EmployeesSvg,
  MarketingSvg,
  ReportsSvg,
  ServicesSvg,
  SettingHomeSvg,
} from '@flyksoft/icons/svg';

// Lazy loading
const AddCustomerScreen = lazy(() => import('@flyksoft/modules/screens/customer/AddCustomerScreen/AddCustomerScreen'));
const MainLayout = lazy(() => import('@flyksoft/modules/layouts/MainLayout/MainLayout'));
const MainAppointmentScreen = lazy(() => import('@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen'));
const CustomerDetailsScreen = lazy(() => import('@flyksoft/modules/screens/customer/CustomerDetailsScreen/CustomerDetailsScreen'));

import {
  CustomerDetailsAllMembeship,
  CustomerDetailsHistory,
} from '@flyksoft/modules/screens/customer/CustomerDetailsScreen/partials/CustomerDetailsBox/partials';


const UserProfile = lazy(() => import('@flyksoft/modules/screens/dashboardNew/MainDashboardScreen/UserProfile/UserProfile'));

import { EmployeeInfo } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials';
import { AddEmployee } from '@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/AddEmployee';
const EmployeeHome = lazy(() => import('@flyksoft/modules/screens/employees/MainEmployeesScreen/partials/EmployeeManegment/partials/EmployeeHome/EmployeeHome'));
const AddProduct = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/AddProduct/AddProduct'));
const AddProductBrand = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/AddProductBrand/AddProductBrand'));
const AddProductCategory = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/AddProductCategory/AddProductCategory'));
const AddProductVendor = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/AddProductVendor/AddProductVendor'));
const NewPurchaseOrder = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/NewPurchaseOrder/NewPurchaseOrder'));
const ProductDetails = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/ProductDetails/ProductDetails'));
const ProductHome = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/ProductHome/ProductHome'));
const ProductList = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/ProductList/ProductList'));
const ProductPurchaseCheckout = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/ProductPurchaseCheckout/ProductPurchaseCheckout'));


import { Products } from '@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/Products';
import { PurchaseOrder } from '@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/PurchaseOrder';
import CombinedInventoryReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/CombinedInventoryReport/CombinedInventoryReport';
import EmailMarkettingReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/EmailMarkettingReport/EmailMarkettingReport';
import PendingShipmentReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PendingShipmentReport/PendingShipmentReport';
import SalesBrandReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/SalesBrandReport/EmployeeSalesReport';
import SalesTypeReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/SalesTypeReport/SalesTypeReport';
import TextMarkettingReport from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/TextMarkettingReport/TextMarkettingReport';
import { ToDoList } from '@flyksoft/modules/screens/setting/MainSettingScreen/partials';
import { AddEditResource } from '@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/AddEditResource';
import { ResourceScreen } from '@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceScreen';
import { Providers } from '@flyksoft/system';


const PurchaseSendReady = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/PurchaseSendReady/PurchaseSendReady'));
const AppointmentCancellation = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/AppointmentCancellation/AppointmentCancellation'));
const BackbarReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BackbarReport/BackbarReport'));
const BookingRebookingReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BookingRebookingReport/BookingRebookingReport'));
const BusinessInteligence = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BusinessInteligence/BusinessInteligence'));
const BusinessInteligenceForcast = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BusinessInteligenceForcast/BusinessInteligenceForcast'));
const BusinessInteligenceSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BusinessInteligenceSales/BusinessInteligenceSales'));
const Cashflow = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/Cashflow/Cashflow'));
const CustomerRetention = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/CustomerRetention/CustomerRetention'));
const DaysOff = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/DaysOff/DaysOff'));
const EmployeeSalesReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/EmployeeSalesReport/EmployeeSalesReport'));
const GiftCardSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/GiftCardSales/GiftCardSales'));
const GiftCardUsage = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/GiftCardUsage/GiftCardUsage'));
const ManualPackageSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/ManualPackageSales/ManualPackageSales'));
const MembershipCancellation = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/MembershipCancellation/MembershipCancellation'));
const MembershipSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/MembershipSales/MembershipSales'));
const PackageSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PackageSales/PackageSales'));
const PackageSummary = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PackageSummary/PackageSummary'));
const PaymentDetails = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PaymentDetails/PaymentDetails'));
const PaymentSummary = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PaymentSummary/PaymentSummary'));
const ProductInventory = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/ProductInventory/ProductInventroy'));
const ProductSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/ProductSales/ProductSales'));
const PurchaseDetails = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/PurchaseDetails/PurchaseDetails'));
const Refund = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/Refund/Refund'));
const SalesForcastReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/SalesForcastReport/SalesForcastReport'));
const SalesReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/SalesReport/SalesReport'));
const CustomerReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/CustomerReport/CustomerReport'));
const LostCustomerReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/LostCustomerReport/LostCustomerReport'));

const AppointmentSummaryReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/AppointmentSummaryReport/AppointmentSummaryReport'));
const BookingPercentageReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/BookingPercentageReport/BookingPercentageReport'));
const NoShowsReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/NoShowsReport/NoShowsReport'));
const NewCustomerReport = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/NewCustomerReport/NewCustomerReport'));
const ServiceSales = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/ServiceSales/ServiceSales'));
const AddCategory = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/AddCategory/AddCategory'));
const AddService = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/AddService/AddService'));
const MainServicesScreen = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/MainServicesScreen'));
const AddOptionGroup = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/AddOptionGroup/AddOptionGroup'));
const AddResourceRequirement = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/AddResourceRequirement/AddResourceRequirement'));
const CategoryScreen = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/CategoryScreen/CategoryScreen'));
const AdvanceCategory = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/CategoryScreen/partials/CategoryManagement/partials/AdvanceCategory/AdvanceCategory'));
const AdvanceCategoryEdit = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/CategoryScreen/partials/CategoryManagement/partials/AdvanceCategoryEdit/AdvanceCategoryEdit'));
const Category = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/CategoryScreen/partials/CategoryManagement/partials/Category/Category'));
const EditCategory = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/EditCategory/EditCategory'));
const ServiceCategoryScreen = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceCategoryScreen/ServiceCategoryScreen'));
const ServiceCustomization = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceCustomization/ServiceCustomization'));
const ServiceDetails = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceDetails/ServiceDetails'));
const ServiceEditOnlineBooking = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceEditOnlineBooking/ServiceEditOnlineBooking'));
const ServiceEmployee = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceEmployee/ServiceEmployee'));
const ServiceHome = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceHome/ShowScreen'));
const ServiceLocation = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceLocation/ServiceLocation'));
const ServiceOnlineBooking = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceOnlineBooking/ServiceOnlineBooking'));
const ServiceResources = lazy(() => import('@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceResources/ServiceResources'));
const MainSettingScreen = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/MainSettingScreen'));
const AddBranch = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddBranch/AddBranch'));
const AddFormTemplate = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddFormTemplate/AddFormTemplate'));
const AddManualPackage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddManualPackage/AddManualPackage'));
const AddMemberShip = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddMembership/AddMembership'));
const AddComboSetup = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddPackageSetup/AddComboSetup'));
const AddPackageSetup = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddPackageSetup/AddPackageSetup'));
const EachComboDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AddPackageSetup/partials/EachComboDetails'));
const AdvancedSetting = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/AdvancedSetting/AdvancedSetting'));
const Branches = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Branches/Branches'));
const BusinessDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/BusinessDetails/BusinessDetails'));
const Cancellations = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CalendarAppointments/Cancellations/Cancellations'));
const DisplayPreferences = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CalendarAppointments/DisplayPreferences/DisplayPreferences'));
const SetSpecialHoursPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CalendarAppointments/DisplayPreferences/partials/SetSpecialHours/SetSpecialHoursPage'));
const QuickTools = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CalendarAppointments/QuickTools/QuickTools'));
const SchedulingOptions = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CalendarAppointments/SchedulingOptions/SchedulingOptions'));
const CashDrawerHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CashDrawer/CashDrawerHome/CashDrawerHome'));
const CashDrawerTable = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/CashDrawer/CashDrawerTable/CashDrawerTable'));
const AddDailyDealPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/AddDailyDealPage/AddDailyDealPage'));
const AddDiscountPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/AddDiscountPage/AddDiscountPage'));
const AddNewDailyDealsTablePage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/AddNewDailyDealsTablePage/AddNewDailyDealsTablePage'));
const AddNewDiscountTablePage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/AddNewDiscountTablePage/AddNewDiscountTablePage'));
const DailyDealsTablePage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/DailyDealsTablePage/DailyDealsTablePage'));
const DiscountTablePage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/DiscountTablePage/DiscountTablePage'));
const PointSettingPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Discount/PointSettingPage/PointSettingPage'));
const EachPackageDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/EachPackageDetails/EachPackageDetails'));
const Expenses = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Expenses/Expenses'));
const AddExpense = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Expenses/partials/AddExpense/AddExpense'));
const EditExpense = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Expenses/partials/EditExpense/EditExpense'));
const FormTemplateHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateHome/FormTemplateHome'));
const FormTemplateScreen = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/FormTemplateScreen'));
const FormTemplateAdvance = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateAdvance/FormTemplateAdvance'));
const FormTemplateDetail = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateDetail/FormTemplateDetail'));
const FormTemplateFormField = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateFormField/FormTemplateFormField'));
const FormAnswerChange = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateFormField/partials/FormAnswerChange/FormAnswerChange'));
const FormEmailChange = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateFormField/partials/FormEmailChange/FormEmailChange'));
const FormNameChange = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateFormField/partials/FormNameChange/FormNameChange'));
const FormPhoneNumberChange = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplateFormField/partials/FormPhoneNumberChange/FormPhoneNumberChange'));
const FormTemplatePreview = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/FormTemplateScreen/partials/FormTemplateManagement/partials/FormTemplatePreview/FormTemplatePreview'));
const GiftCardScreen = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/GiftCardScreen'));
const GiftCardsPreferences = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardPreferences/GiftCardPreferences'));
const GiftCardsPromotion = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardPromotion/GiftCardPromotion'));
const GiftCardsArtwork = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardsArtwork/GiftCardsArtwork'));
const GiftCArdsOnlineSales = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardsOnlineSales/GiftCardsOnlineSales'));
const GiftCardsTable = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardsTable/GiftCardsTable'));
const NewGiftPromotion = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/NewGiftPromotion/NewGiftPromotion'));
const LogoAndBranding = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/LogoAndBranding/LogoAndBranding'));
const CampaignMarketingSetting = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/CampaignMarketingSetting/CampaignMarketingSetting'));
const MarketingCampaignTablePage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/CampaignTablePage/CampaignTablePage'));
const ContentMarketing = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/Content/Content'));
const EmailAndTextMarketing = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/EmailAndTextMarketing/EmailAndTextMarketing'));
const EmailAndTextMarketingHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/EmailAndTextMarketingHome/EmailAndTextMarketingHome'));
const PhotosHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/PhotosHome/PhotosHome'));
const PhotoPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/PhotosPage/PhotosPage'));
const TextContent = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/TextContent/TextContent'));
const TextPreviewContent = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/TextPreviewContent/TextPreviewContent'));
const Membership = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Membership/Membership'));
const MembershipHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MembershipHome/MembershipHome'));
const AdvancedSettings = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/AdvancedSettings/AdvancedSettings'));
const AppointmentBookedPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/AppointmentBooked/AppointmentBooked'));
const AppointmentCancelled = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/AppointmentCancelled/AppointmentCancelled'));
const CheckInProcess = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/CheckInProcess/CheckInProcess'));
const FormSubmitted = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/FormSubmitted/FormSubmitted'));
const GiftCards = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/GiftCards/GiftCards'));
const Memberships = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/Membership/Memberships'));
const SaleClosed = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/SaleClosed/SaleClosed'));
const ScheduleReschedule = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/ScheduleReschedule/ScheduleReschedule'));
const WaitlistEntries = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/MessageSetting/WaitlistEntries/WaitlistEntries'));
const EmployeeSection = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/OnlineBooking/EmployeeSection/EmployeeSection'));
const Preferences = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/OnlineBooking/Preferences/Preferences'));
const SetupIntegration = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/OnlineBooking/SetupIntegration/SetupIntegration'));
const PackagDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PacakgeDetails/PackageDetails'));
const PackageSetup = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PackageSetup/PackageSetup'));
const PackageList = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PackagesList/PackageList'));
const PaymentCheckoutAdvancedSetting = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PaymentsCheckout/PaymentCheckoutAdvancedSetting/PaymentCheckoutAdvancedSetting'));
const PaymentCheckoutBackBar = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PaymentsCheckout/PaymentCheckoutBackbar/PaymentCheckoutBackbar'));
const PaymentCheckoutInvoices = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PaymentsCheckout/PaymentCheckoutInvoices/PaymentCheckoutInvoices'));
const PaymentCheckoutReceiptSetting = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PaymentsCheckout/PaymentCheckoutReceiptSetting/PaymentCheckoutReceiptSetting'));
const PaymentCheckoutInvoicesCopy = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PaymentsCheckoutCopy/PaymentCheckoutInvoices/PaymentCheckoutInvoicesCopy'));
const PayrollHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PayrollHome/PayrollHome'));
const PhoneNumbers = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/PhoneNumbers/PhoneNumbers'));
const AddGroupResource = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/AddGroupResource/AddGroupResource'));
const ResourceEditAdvancedPage = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceGroupScreen/partials/ResourceGroupManagement/partials/ResourceEditAdvanced/ResourceEditAdvancedPage'));
const ResourceGroupAdvanced = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceGroupScreen/partials/ResourceGroupManagement/partials/ResourceGroupAdvanced/ResourceGroupAdvanced'));
const ResourceGroupDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceGroupScreen/partials/ResourceGroupManagement/partials/ResourceGroupDetails/ResourceGroupDetails'));
const ResourceGroupScreen = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceGroupScreen/ResourceGroupScreen'));
const ResourceDetails = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceScreen/partials/ResourceManagement/partials/ResourceDetails/ResourceDerails'));
const ResourceSchedule = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceScreen/partials/ResourceManagement/partials/ResourceSchedule/ResourceSchedule'));
const ResourceServices = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourceScreen/partials/ResourceManagement/partials/ResourceServices/ResourceServices'));
const ResourcesHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Resources/ResourcesHome/ResourcesHome'));
const SettingHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/SettingHome/SettingHome'));
const TimeClock = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/TimeClock'));
const TimeClockTable = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/TimeClockTable/TimeClockTable'));
const AddToDo = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/ToDoList/partials/AddToDo/AddToDo'));

const AuthLayout = lazy(() => import('@flyksoft/modules/layouts/AuthLayout/AuthLayout'));
const ForgotScreen = lazy(() => import('@flyksoft/modules/screens/auth/ForgotScreen/ForgotScreen'));
const LoginScreen = lazy(() => import('@flyksoft/modules/screens/auth/LoginScreen/LoginScreen'));
const MainCustomerScreen = lazy(() => import('@flyksoft/modules/screens/customer/MainCustomerScreen/MainCustomerScreen'));
const MainDashboardScreen = lazy(() => import('@flyksoft/modules/screens/dashboardNew/MainDashboardScreen/MainDashboardScreen'));
const MainEmployeesScreen = lazy(() => import('@flyksoft/modules/screens/employees/MainEmployeesScreen/MainEmployeesScreen'));
const MainProductScreen = lazy(() => import('@flyksoft/modules/screens/product/MainProductScreen/MainProductScreen'));
const MainReportsScreen = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/MainReportsScreen'));
const ItemPurchase = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/ItemPurchase/ItemPurchase'));
const StockValue = lazy(() => import('@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/StockValue/StockValue'));
const GoogleAnalytics = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/Integeration/GoogleAnalytics'));
const IntegrationsHome = lazy(() => import('@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/Marketing/Integeration/IntegrationsHome'));

export const ROUTES = {
  DASHBOARD: {
    main: {
      icon: <DashboardHomeSvg />,
      path: '/',
      href: accessRoutes('/'),
      title: 'Dashboard',
    },
  },

  USER_PROFILE_DASHBOARD: {
    main: {
      icon: <DashboardHomeSvg />,
      path: '/user-profile',
      href: accessRoutes('/user-profile'),
      title: 'User Profile',
    },
  },

  APPOINTMENT: {
    main: {
      icon: <AppointmentSvg />,
      path: '/appointment',
      href: accessRoutes('/appointment'),
      title: 'Appointment',
    },
  },
  CUSTOMER: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer',
      href: accessRoutes('/customer'),
      title: 'Customers',
    },
  },
  ADD_CUSTOMER: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer/create',
      href: accessRoutes('/customer/create'),
      title: 'Customer',
      subTitle: 'Add customer',
      titlePath: '/customer',
    },
  },
  EDIT_CUSTOMER: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer/edit/:id',
      href: accessRoutes('/customer/edit'),
      title: 'Customer',
      subTitle: 'Edit customer',
      titlePath: '/customer',
    },
  },
  CUSTOMER_DETAILS: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer/details/:id',
      href: accessRoutes('/customer/details'),
      title: 'Customer',
      subTitle: 'Customer details',
      titlePath: '/customer',
    },
  },
  APPOINTMENT_CUSTOMER_DETAILS: {
    main: {
      icon: <CustomerSvg />,
      path: '/appointment/customer/details/:id',
      href: accessRoutes('appointment/customer/details'),
      title: 'Appointment Customer Detail',
      subTitle: 'Appointment Customer details',
      titlePath: '/customer',
    },
  },
  CUSTOMER_DETAILS_HISTORY: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer/details/history/:id',
      href: accessRoutes('/customer/details/history'),
      title: 'Customer',
    },
  },
  CUSTOMER_DETAILS_ALL_MEMBERSHIP: {
    main: {
      icon: <CustomerSvg />,
      path: '/customer/details/allMembership',
      href: accessRoutes('/customer/details/allMembership'),
      title: 'Customer',
    },
  },
  PRODUCT: {
    main: {
      icon: <MarketingSvg />,
      path: '/product',
      href: accessRoutes('/product'),
      title: 'Products',
    },
  },
  PRODUCT_HOME: {
    main: {
      icon: <MarketingSvg />,
      path: '/product/',
      href: accessRoutes('/product/'),
      title: 'Product',
    },
  },
  PRODUCT_ADD: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/add-product',
      href: accessRoutes('/product/add-product'),
      title: 'Product',
      subTitle: 'Add product',
      titlePath: '/product',
    },
  },
  PRODUCT_DETAILS: {
    main: {
      icon: <MarketingSvg />,
      path: '/product/product_detail/:id',
      href: accessRoutes('/product/product_detail'),
      title: 'Product',
    },
  },
  PRODUCT_ADD_ADD_BRAND: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/add-product/add-brand',
      href: accessRoutes('/product/add-product/add-brand'),
      title: 'Add Products Brands',
    },
  },
  PRODUCT_ADD_ADD_CATEGORY: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/add-product/add-category',
      href: accessRoutes('/product/add-product/add-category'),
      title: 'Add Products Categories',
    },
  },
  PRODUCT_ADD_ADD_VENDOR: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/add-product/add-vendor',
      href: accessRoutes('/product/add-product/add-vendor'),
      title: 'Add Products Vendors',
    },
  },
  PRODUCT_Edit_VENDOR: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/add-product/edit-vendor/:id',
      href: accessRoutes('/product/add-product/edit-vendor'),
      title: 'Edit Products Vendors',
    },
  },
  PRODUCT_NEW_PURCHASE: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/new-purchase',
      href: accessRoutes('/product/new-purchase'),
      title: 'New Purchase',
    },
  },
  PRODUCT_ADD_NEW_PURCHASE_ORDER: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/new-purchase-order/:id',
      href: accessRoutes('/product/new-purchase-order'),
      title: 'New Purchase',
    },
  },
  PRODUCT_PRODUCTS: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/products',
      href: accessRoutes('/product/products'),
      title: 'Products',
    },
  },
  PRODUCT_PURCHASE_SEND_READY: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/purchase-send',
      href: accessRoutes('/product/purchase-send'),
      title: 'Purchase Order',
    },
  },
  PRODUCT_PURCHASE_CHECKOUT: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/purchase-checkout/:id',
      href: accessRoutes('/product/purchase-checkout'),
      title: 'Purchase Order',
    },
  },
  PRODUCT_PURCHASE_CHECKOUT_: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/purchase-checkout',
      href: accessRoutes('/product/purchase-checkout'),
      title: 'Purchase Order',
    },
  },
  PRODUCT_PURCHASE_RECEIVED: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/purchase-received/:id',
      href: accessRoutes('/product/purchase-received'),
      title: 'Purchase Order',
    },
  },
  PRODUCT_PURCHASE_ORDER: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/purchase-order',
      href: accessRoutes('/product/purchase-order'),
      title: 'Purchase Order',
    },
  },
  PRODUCT_EDIT: {
    main: {
      icon: <ServicesSvg />,
      path: '/product/edit-product/:id',
      href: accessRoutes('/product/edit-product'),
      title: 'Product',
      subTitle: 'Edit product',
      titlePath: '/product',
    },
  },
  SERVICES: {
    main: {
      icon: <ServicesSvg />,
      path: '/services',
      href: accessRoutes('/services'),
      title: 'Services',
    },
  },
  SERVICES_HOME: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/',
      href: accessRoutes('/services/'),
      title: 'Services',
    },
  },
  SERVICES_ADD: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/add-service',
      href: accessRoutes('/services/add-service'),
      title: 'Services',
      subTitle: 'Add service',
      titlePath: '/services',
    },
  },
  SERVICE_CATEGORY_SCREEN: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id',
      href: accessRoutes('/services/categories/:id'),
      title: 'Services Category Screen',
    },
  },
  SERVICE_MAIN_CATEGORY_SCREEN: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id',
      href: accessRoutes('/services/category/:name'),
      title: 'Services Category Screen',
    },
  },
  SERVICE_CATEGORY_DETAIL: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id/details',
      href: accessRoutes('/services/id/:name/details'),
      title: 'Services Category',
    },
  },
  SERVICE_CATEGORY_ADVANCED: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id/advanced',
      href: accessRoutes('/services/category/:id/advanced'),
      title: 'Services Category Advanced',
    },
  },
  SERVICE_CATEGORY_ADVANCED_EDIT: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id/advanced/edit',
      href: accessRoutes('/services/category/:id/advanced/edit'),
      title: 'Services Category Advanced Edit',
    },
  },
  SERVICE_CATEGORY_DETAIL_EDIT: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id/details/edit',
      href: accessRoutes('/services/category/:id/details/edit'),
      title: 'Services Category Edit',
    },
  },
  SERVICE_CATEGORY_DETAIL_ADVANCE: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/category/:id/advanced',
      href: accessRoutes('/services/category/:id/advanced'),
      title: 'Services Category Advance',
    },
  },
  SERVICE_DETAILS: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/details',
      href: accessRoutes('/services/categories/:id/details'),
      title: 'Add Services',
    },
  },
  SERVICE_LOCATION: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/location',
      href: accessRoutes('/services/categories/:id/location'),
      title: 'Location',
    },
  },
  SERVICE_DETAILS_EDIT: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/details/edit',
      href: accessRoutes('/services/categories/:id/details/edit'),
      title: 'Add Services',
    },
  },
  SERVICE_CUSTOMIZATION: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/customization',
      href: accessRoutes('/services/categories/:id/customization'),
      title: 'Service Customization',
    },
  },
  SERVICE_Employee: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/employee',
      href: accessRoutes('/services/categories/:id/employee'),
      title: 'Service Employee',
    },
  },
  SERVICE_OnlineBooking: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/onlinebooking',
      href: accessRoutes('/services/categories/:id/onlinebooking'),
      title: 'Service Online Booking',
    },
  },
  SERVICE_ONLINEBOOKING_EDIT: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/onlinebooking/edit',
      href: accessRoutes('/services/categories/:id/onlinebooking/edit'),
      title: 'Service Online Booking Edit',
    },
  },
  SERVICE_RESOURCES: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/resources',
      href: accessRoutes('/services/categories/:id/resources'),
      title: 'Service Resources',
    },
  },
  SERVICE_ADD_RESOURCES_REQUIREMENT: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/resources/req',
      href: accessRoutes('/services/categories/:id/resources/req'),
      title: 'Add Group Option',
    },
  },
  SERVICE_ADD_OPTION_GROUP: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/categories/:id/customization/add',
      href: accessRoutes('/services/categories/:id/customization/add'),
      title: 'Service Resources',
    },
  },
  CATEGORY_ADD: {
    main: {
      icon: <ServicesSvg />,
      path: '/services/add_category',
      href: accessRoutes('/services/add_category'),
      title: 'Add Category',
    },
  },
  EMPLOYEES: {
    main: {
      icon: <EmployeesSvg />,
      path: '/employees',
      href: accessRoutes('/employees'),
      title: 'Employees',
    },
  },
  EMPLOYEES_HOME: {
    main: {
      icon: <EmployeesSvg />,
      path: '/employees/',
      href: accessRoutes('/employees/'),
      title: 'Employees Home',
    },
  },
  EMPLOYEES_ADD: {
    main: {
      icon: <EmployeesSvg />,
      path: '/employees/add',
      href: accessRoutes('/employees/add'),
      title: 'Add Employees',
    },
  },
  EMPLOYEES_INFO: {
    main: {
      icon: <EmployeesSvg />,
      path: '/employees/info/:id',
      href: accessRoutes('/employees/info'),
      title: 'Employee INFO',
    },
  },

  SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting',
      href: accessRoutes('/setting'),
      title: 'Settings',
    },
  },
  SETTING_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/',
      href: accessRoutes('/setting/'),
      title: 'Settings',
    },
  },
  SETTING_MEMBERSHIP_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/home-membership',
      href: accessRoutes('/setting/home-membership'),
      title: 'Settings',
    },
  },

  SETTING_ADD_MEMBERSHIP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/add-membership',
      href: accessRoutes('/setting/add-membership'),
      title: 'Settings',
    },
  },

  SETTING_MEMBERSHIP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/membership',
      href: accessRoutes('/setting/membership'),
      title: 'Settings',
    },
  },

  SETTING_PACKAGE_DETAIL_HELPER_ROUTE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/package/',
      href: accessRoutes('/setting/package/'),
      title: 'Settings',
    },
  },
  SETTING_COMBO_DETAIL_HELPER_ROUTE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/combo/',
      href: accessRoutes('/setting/combo/'),
      title: 'Settings',
    },
  },

  SETTING_PACKAGE_SETUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/package_setup',
      href: accessRoutes('/setting/package_setup'),
      title: 'Settings',
    },
  },

  SETTING_ADD_PACKAGE_SETUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/add_package_setup',
      href: accessRoutes('/setting/add_package_setup'),
      title: 'Settings',
    },
  },
  SETTING_ADD_COMBO_SETUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/add_combo_setup',
      href: accessRoutes('/setting/add_combo_setup'),
      title: 'Settings',
    },
  },

  SETTING_EDIT_COMBO_SETUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/edit_combo_setup/:id',
      href: accessRoutes('/setting/edit_combo_setup/:id'),
      helper: accessRoutes('/setting/edit_combo_setup'),
      title: 'Settings',
    },
  },

  SETTING_EDIT_PACKAGE_SETUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/edit_package_setup/:id',
      href: accessRoutes('/setting/edit_package_setup/:id'),
      helper: accessRoutes('/setting/edit_package_setup'),
      title: 'Settings',
    },
  },

  SETTING_PACKAGE_DETAIL: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/package/:id/detail',
      href: accessRoutes('/setting/package/:id/detail'),
      title: 'Settings',
    },
  },
  SETTING_COMBO_DETAIL: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/combo/:id/detail',
      href: accessRoutes('/setting/combo/:id/detail'),
      title: 'Settings',
    },
  },

  SETTING_PACKAGE_LIST: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/package_list',
      href: accessRoutes('/setting/package_list'),
      title: 'Settings',
    },
  },

  SETTING_ADD_MANUAL_PACKAGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/add_manual_package',
      href: accessRoutes('/setting/add_manual_package'),
      title: 'Settings',
    },
  },

  SETTING_MANUAL_PACKAGE_DETAILS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/manual-package_details/:id',
      href: accessRoutes('/setting/manual-package_details/:id'),
      title: 'Settings',
    },
  },

  SETTING_MANUAL_PACKAGE_DETAILS_BASE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/manual-package_details',
      href: accessRoutes('/setting/manual-package_details'),
      title: 'Settings',
    },
  },

  SETTING_BUSSINES_DETAILS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/business_details',
      href: accessRoutes('/setting/business_details'),
      title: 'Settings',
    },
  },

  SETTING_BRANCHES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/branches',
      href: accessRoutes('/setting/branches'),
      title: 'Settings',
    },
  },

  SETTING_ADD_BRANCHES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/branches/add_branch',
      href: accessRoutes('/setting/branches/add_branch'),
      title: 'Settings',
    },
  },

  SETTING_EDIT_BRANCHES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/branches/edit',
      href: accessRoutes('/setting/branches/edit'),
      title: 'Settings',
    },
  },

  SETTING_PHONE_NUMBERS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/phone_numbers',
      href: accessRoutes('/setting/phone_numbers'),
      title: 'Settings',
    },
  },

  SETTING_LOGO_AND_BRANDING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/logo_branding',
      href: accessRoutes('/setting/logo_branding'),
      title: 'Settings',
    },
  },

  SETTING_ADVANCED_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/advanced_setting',
      href: accessRoutes('/setting/advanced_setting'),
      title: 'Settings',
    },
  },

  SETTING_TODO_LIST: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/todo_list',
      href: accessRoutes('/setting/todo_list'),
      title: 'Settings',
    },
  },

  SETTING_ADD_TODO_LIST: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/todo_list/add',
      href: accessRoutes('/setting/todo_list/add'),
      title: 'Settings',
    },
  },

  SETTING_EXPENSES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/expenses',
      href: accessRoutes('/setting/expenses'),
      title: 'Settings',
    },
  },

  SETTING_ADD_EXPENSES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/expenses/add',
      href: accessRoutes('/setting/expenses/add'),
      title: 'Settings',
    },
  },

  SETTING_EDIT_EXPENSES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/expenses/edit',
      href: accessRoutes('/setting/expenses/edit'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-template',
      href: accessRoutes('/setting/form-template'),
      title: 'Settings',
    },
  },

  SETTING_ADD_FORM_TEMPLATE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-template/add',
      href: accessRoutes('/setting/form-template/add'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_SCREEN: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/',
      href: accessRoutes('/setting/form-templates/:name/'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_DETAIL: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/detail',
      href: accessRoutes('/setting/form-templates/:name/detail'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_FORM_FIELD: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/form-fields',
      href: accessRoutes('/setting/form-templates/:name/form-fields'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_ADVANCE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/advance',
      href: accessRoutes('/setting/form-templates/:name/advance'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_Preview: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/preview',
      href: accessRoutes('/setting/form-templates/:name/preview'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_NAME_FORM_CHANGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/name-form',
      href: accessRoutes('/setting/form-templates/:name/name-form'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_EMAIL_FORM_CHANGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/email-form',
      href: accessRoutes('/setting/form-templates/:name/email-form'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_PHONE_NUMBER_FORM_CHANGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/phonenumber-form',
      href: accessRoutes('/setting/form-templates/:name/phonenumber-form'),
      title: 'Settings',
    },
  },

  SETTING_FORM_TEMPLATE_ANSWER_FORM_CHANGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/form-templates/:name/answer-form',
      href: accessRoutes('/setting/form-templates/:name/answer-form'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources',
      href: accessRoutes('/setting/resources'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_ADD: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/add',
      href: accessRoutes('/setting/resources/add'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_EDIT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/edit/:id',
      href: accessRoutes('/setting/resources/edit/:id'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_ADD_GROUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/group',
      href: accessRoutes('/setting/resources/group'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_EDIT_GROUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/group/edit/:id',
      href: accessRoutes('/setting/resources/group/edit/:id'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_EDIT_GROUP_HREF: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/group/edit',
      href: accessRoutes('/setting/resources/group/edit'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_GROUP: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen-group',
      href: accessRoutes('/setting/resources/screen-group'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_GROUP_DETAIL: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen-group/:id/details',
      href: accessRoutes('/setting/resources/screen-group/:id/details'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_GROUP_ADVANCED: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen-group/:id/advanced',
      href: accessRoutes('/setting/resources/screen-group/:id/advanced'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_GROUP_EDIT_ADVANCED: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen-group/:id/advanced/edit',
      href: accessRoutes('/setting/resources/screen-group/:id/advanced/edit'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen',
      href: accessRoutes('/setting/resources/screen'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_DETAILS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen/:id/details',
      href: accessRoutes('/setting/resources/screen/:/details'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_SCHEDULE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen/:id/schedule',
      href: accessRoutes('/setting/resources/screen/:id/schedule'),
      title: 'Settings',
    },
  },

  SETTING_RESOURCES_SCREEN_SERVICES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/resources/screen/:id/services',
      href: accessRoutes('/setting/resources/screen/:id/services'),
      title: 'Settings',
    },
  },

  SETTING_TIME_CLOCK_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/timeclock/home',
      href: accessRoutes('/setting/timeclock/home'),
      title: 'Time Clock',
    },
  },

  // SETTING_TIME_CLOCK_APPROVAL: {
  //   main: {
  //     icon: <SettingHomeSvg />,
  //     path: '/setting/timeclock/approval',
  //     href: accessRoutes('/setting/timeclock/approval'),
  //     title: 'Time Clock',
  //   },
  // },

  // SETTING_TIME_CLOCK_CLOCKIN: {
  //   main: {
  //     icon: <SettingHomeSvg />,
  //     path: '/setting/timeclock/clockin',
  //     href: accessRoutes('/setting/timeclock/clockin'),
  //     title: 'Time Clock',
  //   },
  // },

  // SETTING_TIME_CLOCK_CHECK_IN: {
  //   main: {
  //     icon: <SettingHomeSvg />,
  //     path: '/setting/timeclock/checkedin',
  //     href: accessRoutes('/setting/timeclock/checkedin'),
  //     title: 'Setting',
  //   },
  // },

  SETTING_TIME_CLOCK_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/timeclock/table',
      href: accessRoutes('/setting/timeclock/table'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen',
      href: accessRoutes('/setting/giftcard/screen'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_GIFTCARDS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/giftcards',
      href: accessRoutes('/setting/giftcard/screen/giftcards'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_ONLINESALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/onlinesales',
      href: accessRoutes('/setting/giftcard/screen/onlinesales'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_ARTWORK: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/artwork',
      href: accessRoutes('/setting/giftcard/screen/artwork'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_PREFERENCES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/preferences',
      href: accessRoutes('/setting/giftcard/screen/preferences'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_PROMOTION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/promotion',
      href: accessRoutes('/setting/giftcard/screen/promotion'),
      title: 'Setting',
    },
  },

  SETTING_GIFT_CARD_SCREEN_NEW_GIFT_PROMOTION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/giftcard/screen/new_gift_promotion',
      href: accessRoutes('/setting/giftcard/screen/new_gift_promotion'),
      title: 'Setting',
    },
  },

  SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/calendar_appointment/display_preferences',
      href: accessRoutes('/setting/calendar_appointment/display_preferences'),
      title: 'Setting',
    },
  },

  SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES_SPECIAL_HOURS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/calendar_appointment/display_preferences/special_hours',
      href: accessRoutes(
        '/setting/calendar_appointment/display_preferences/special_hours'
      ),
      title: 'Setting',
    },
  },

  SETTING_CALENDAR_APPOINTMENT_SCHEDULING_OPTIONS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/calendar_appointment/scheduling_options',
      href: accessRoutes('/setting/calendar_appointment/scheduling_options'),
      title: 'Setting',
    },
  },

  SETTING_CALENDAR_APPOINTMENT_CANCELLATIONS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/calendar_appointment/cancellations',
      href: accessRoutes('/setting/calendar_appointment/cancellations'),
      title: 'Setting',
    },
  },

  SETTING_CALENDAR_APPOINTMENT_QUICK_TOOLS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/calendar_appointment/quick_tools',
      href: accessRoutes('/setting/calendar_appointment/quick_tools'),
      title: 'Setting',
    },
  },

  SETTING_ONLINE_BOOKING_SETUPINTEGRATION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/online_booking/setup_integration',
      href: accessRoutes('/setting/online_booking/setup_integration'),
      title: 'Setting',
    },
  },

  SETTING_ONLINE_BOOKING_PREFERENCES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/online_booking/preferences',
      href: accessRoutes('/setting/online_booking/preferences'),
      title: 'Setting',
    },
  },

  SETTING_ONLINE_BOOKING_EMPLOYEE_SECTION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/online_booking/employee_section',
      href: accessRoutes('/setting/online_booking/employee_section'),
      title: 'Setting',
    },
  },

  SETTING_CASH_DRAWER_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/cash_drawer/home',
      href: accessRoutes('/setting/cash_drawer/home'),
      title: 'Setting',
    },
  },

  SETTING_CASH_DRAWER_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/cash_drawer/table',
      href: accessRoutes('/setting/cash_drawer/table'),
      title: 'Setting',
    },
  },

  SETTING_PAYROLL_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payroll/home',
      href: accessRoutes('/setting/payroll/home'),
      title: 'Setting',
    },
  },

  SETTING_PAYMENT_CHECKOUT_RECEIPT_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payment_checkout/receipt',
      href: accessRoutes('/setting/payment_checkout/receipt'),
      title: 'Setting',
    },
  },

  SETTING_PAYMENT_CHECKOUT_INVOICES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payment_checkout/invoice',
      href: accessRoutes('/setting/payment_checkout/invoice'),
      title: 'Invoices',
    },
  },

  APPOINTMENT_PAYMENT_CHECKOUT_INVOICES: {
    main: {
      icon: <AppointmentSvg />,
      path: '/appointment/payment_checkout/invoices',
      href: accessRoutes('/appointment/payment_checkout/invoices'),
      title: 'Appointment',
    },
  },

  SETTING_PAYMENT_CHECKOUT_BACKBAR: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payment_checkout/backbar',
      href: accessRoutes('/setting/payment_checkout/backbar'),
      title: 'Backbar',
    },
  },

  SETTING_PAYMENT_CHECKOUT_BACKBAR_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payment_checkout/back_bar',
      href: accessRoutes('/setting/payment_checkout/back_bar'),
      title: 'Setting',
    },
  },

  SETTING_PAYMENT_CHECKOUT_ADVANCED_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/payment_checkout/advanced-setting',
      href: accessRoutes('/setting/payment_checkout/advanced-setting'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/home',
      href: accessRoutes('/setting/marketing/home'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/campaign',
      href: accessRoutes('/setting/marketing/campaign'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN_EDIT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/campaign/:id',
      href: accessRoutes('/setting/marketing/campaign/:id'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_CONTENT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/content',
      href: accessRoutes('/setting/marketing/content'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_TEXT_CONTENT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/text-content',
      href: accessRoutes('/setting/marketing/text-content'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_TEXT_CONTENT_EDIT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/text-content/edit/:id',
      href: accessRoutes('/setting/marketing/text-content/edit/:id'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_TEXT_CONTENT_PREVIEW: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/text-content/preview',
      href: accessRoutes('/setting/marketing/text-content/preview'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_CAMPAIGN_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/setting',
      href: accessRoutes('/setting/marketing/setting'),
      title: 'Setting',
    },
  },

  SETTING_MARKETING_CAMPAIGN_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/table',
      href: accessRoutes('/setting/marketing/table'),
      title: 'Setting',
    },
  },
  SETTING_MARKETING_PHOTOS_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/photos/home',
      href: accessRoutes('/setting/marketing/photos/home'),
      title: 'Setting',
    },
  },
  SETTING_MARKETING_INTEGRATIONS_HOME: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/integrations/home',
      href: accessRoutes('/setting/marketing/integrations/home'),
      title: 'Setting',
    },
  },
  SETTING_MARKETING_GOOGLE_ANALYTICS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/integrations/google-analytics',
      href: accessRoutes('/setting/marketing/integrations/google-analytics'),
      title: 'Google Analytic',
    },
  },

  SETTING_MARKETING_PHOTOS_PAGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/marketing/photos/page',
      href: accessRoutes('/setting/marketing/photos/page'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/table',
      href: accessRoutes('/setting/discount/table'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_ADD: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/add',
      href: accessRoutes('/setting/discount/add'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_EDIT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/edit/:id',
      href: accessRoutes('/setting/discount/edit/:id'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_EDIT_BASE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/edit/',
      href: accessRoutes('/setting/discount/edit/'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_POINT_SETTING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/point-setting',
      href: accessRoutes('/setting/discount/point-setting'),
      title: 'Setting',
    },
  },

  SETTING_DISCOUNT_ADD_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/add-table',
      href: accessRoutes('/setting/discount/add-table'),
      title: 'Setting',
    },
  },

  SETTING_DAILY_DEALS_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/daily-deals',
      href: accessRoutes('/setting/discount/daily-deals'),
      title: 'Setting',
    },
  },

  SETTING_DAILY_DEALS_ADD: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/daily-deals/add',
      href: accessRoutes('/setting/discount/daily-deals/add'),
      title: 'Setting',
    },
  },

  SETTING_DAILY_DEALS_EDIT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/daily-deals/edit/:id',
      href: accessRoutes('/setting/discount/daily-deals/edit/:id'),
      title: 'Setting',
    },
  },

  SETTING_DAILY_DEAL_EDIT_BASE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/daily-deals/edit/',
      href: accessRoutes('/setting/discount/daily-deals/edit/'),
      title: 'Setting',
    },
  },

  SETTING_DAILY_DEALS_ADD_TABLE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/discount/daily-deals/add-table',
      href: accessRoutes('/setting/discount/daily-deals/add-table'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_APPOINTMENT_BOOKING: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/appointment-booking',
      href: accessRoutes('/setting/message-setting/appointment-booking'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_SCHEDULE_RESCHEDULE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/schedule-reschedule',
      href: accessRoutes('/setting/message-setting/schedule-reschedule'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_APPOINTMENT_CANCELLED: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/appointment-cancelled',
      href: accessRoutes('/setting/message-setting/appointment-cancelled'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_FORM_SUBMITTED: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/form-submitted',
      href: accessRoutes('/setting/message-setting/form-submitted'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_WAIT_LIST_ENTRIES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/waitlist-entries',
      href: accessRoutes('/setting/message-setting/waitlist-entries'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_CHECK_IN_PROCESS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/checkin_process',
      href: accessRoutes('/setting/message-setting/checkin_process'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_SALE_CLOSED: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/sale-closed',
      href: accessRoutes('/setting/message-setting/sale-closed'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_GIFT_CARDS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/gift-cards',
      href: accessRoutes('/setting/message-setting/gift-cards'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_SETTING_MEMBERSHIPS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/membership',
      href: accessRoutes('/setting/message-setting/membership'),
      title: 'Setting',
    },
  },

  SETTING_MESSAGE_ADVANCED_SETTINGS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/setting/message-setting/advanced_settings',
      href: accessRoutes('/setting/message-setting/advanced_settings'),
      title: 'Setting',
    },
  },

  REPORTS: {
    main: {
      icon: <ReportsSvg />,
      path: '/reports',
      href: accessRoutes('/reports'),
      title: 'Reports',
    },
  },

  REPORTS_SALES_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/sales-report',
      href: accessRoutes('/reports/sales-report'),
      title: 'Report',
    },
  },

  REPORTS_CUSTOMER_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/customer-report',
      href: accessRoutes('/reports/customer-report'),
      title: 'Report',
    },
  },

  REPORTS_LOST_CUSTOMER_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/customer-lost-report',
      href: accessRoutes('/reports/customer-lost-report'),
      title: 'Report',
    },
  },

  REPORTS_EMAIL_MARKETTING_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/email-marketting-report',
      href: accessRoutes('/reports/email-marketting-report'),
      title: 'Report',
    },
  },

  REPORTS_TEXT_MARKETTING_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/text-marketting-report',
      href: accessRoutes('/reports/text-marketting-report'),
      title: 'Report',
    },
  },


  REPORTS_SALES_BRAND_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/sales-brand-report',
      href: accessRoutes('/reports/sales-brand-report'),
      title: 'Report',
    },
  },


  REPORTS_SALES_TYPE_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/sales-type-report',
      href: accessRoutes('/reports/sales-type-report'),
      title: 'Report',
    },
  },

  REPORTS_PENDING_SHIPMENT_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/pending-sales-report',
      href: accessRoutes('/reports/pending-sales-report'),
      title: 'Report',
    },
  },

  REPORTS_COMBINED_INVENTORY_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/combined-inventory-report',
      href: accessRoutes('/reports/combined-inventory-report'),
      title: 'Report',
    },
  },

  REPORTS_APPOINTMENT_SUMMARY_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/appointment-summary-report',
      href: accessRoutes('/reports/appointment-summary-report'),
      title: 'Report',
    },
  },

  REPORTS_BOOKING_PERCENTAGE_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/booking-percentage-report',
      href: accessRoutes('/reports/booking-percentage-report'),
      title: 'Report',
    },
  },

  REPORTS_NO_SHOWS_CUSTOMER: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/no-shows-report',
      href: accessRoutes('/reports/no-shows-report'),
      title: 'Report',
    },
  },


  REPORTS_NEW_CUSTOMER: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/customer-new-report',
      href: accessRoutes('/reports/customer-new-report'),
      title: 'Report',
    },
  },


  REPORTS_SERVICE_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/service-sales',
      href: accessRoutes('/reports/service-sales'),
      title: 'Report',
    },
  },

  REPORTS_PRODUCT_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/product-sales',
      href: accessRoutes('/reports/product-sales'),
      title: 'Report',
    },
  },

  REPORTS_SALES_FORCAST_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/sales-forcast-report',
      href: accessRoutes('/reports/sales-forcast-report'),
      title: 'Report',
    },
  },

  REPORTS_EMPLOYEE_SALES_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/employee_sales_report',
      href: accessRoutes('/reports/employee_sales_report'),
      title: 'Report',
    },
  },

  REPORTS_BOOKING_REBOOKING_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/booking_rebooking_report',
      href: accessRoutes('/reports/booking_rebooking_report'),
      title: 'Report',
    },
  },

  REPORTS_DAYS_OFF: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/days_off',
      href: accessRoutes('/reports/days_off'),
      title: 'Report',
    },
  },

  REPORTS_GIFT_CARD_USAGE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/gift-card-usage',
      href: accessRoutes('/reports/gift-card-usage'),
      title: 'Report',
    },
  },

  REPORTS_GIFT_CARD_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/gift-card-sales',
      href: accessRoutes('/reports/gift-card-sales'),
      title: 'Report',
    },
  },

  REPORTS_MEMBERSHIP_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/membership-sales',
      href: accessRoutes('/reports/membership-sales'),
      title: 'Report',
    },
  },

  REPORTS_MEMBERSHIP_CANCELLATION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/membership-cancellation',
      href: accessRoutes('/reports/membership-cancellation'),
      title: 'Report',
    },
  },

  REPORTS_PACKAGE_SUMMARY: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/package_summary',
      href: accessRoutes('/reports/package_summary'),
      title: 'Report',
    },
  },

  REPORTS_PACKAGE_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/package_sales',
      href: accessRoutes('/reports/package_sales'),
      title: 'Report',
    },
  },

  REPORTS_MANUAL_PACKAGE_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/manual_package_sales',
      href: accessRoutes('/reports/manual_package_sales'),
      title: 'Report',
    },
  },

  REPORTS_PAYMENT_SUMMARY: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/payment_summary',
      href: accessRoutes('/reports/payment_summary'),
      title: 'Report',
    },
  },

  REPORTS_PAYMENT_DETAILS: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/payment_details',
      href: accessRoutes('/reports/payment_details'),
      title: 'Report',
    },
  },

  REPORTS_REFUND: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/refund',
      href: accessRoutes('/reports/refund'),
      title: 'Report',
    },
  },

  REPORTS_PRODUCT_INVENTORY: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/inventory',
      href: accessRoutes('/reports/inventory'),
      title: 'Report',
    },
  },
  PURCHASE_DETAILS_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/purchase_details',
      href: accessRoutes('/reports/purchase_details'),
      title: 'Report',
    },
  },
  STOCK_VALUE_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/stock_value',
      href: accessRoutes('/reports/stock_value'),
      title: 'Report',
    },
  },
  ITEM_PURCHASE_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/item_purchase',
      href: accessRoutes('/reports/item_purchase'),
      title: 'Report',
    },
  },

  REPORTS_BACKBAR_REPORT: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/backbar_report',
      href: accessRoutes('/reports/backbar_report'),
      title: 'Report',
    },
  },

  REPORTS_CASH_FLOW: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/cash_flow',
      href: accessRoutes('/reports/cash_flow'),
      title: 'Report',
    },
  },

  REPORTS_BUSINESS_INTELIGENCE: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/business_inteligence',
      href: accessRoutes('/reports/business_inteligence'),
      title: 'Report',
    },
  },

  REPORTS_BUSINESS_INTELIGENCE_FORCAST: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/business_forcast',
      href: accessRoutes('/reports/business_forcast'),
      title: 'Report',
    },
  },

  REPORTS_BUSINESS_INTELIGENCE_SALES: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/business_sales',
      href: accessRoutes('/reports/business_sales'),
      title: 'Report',
    },
  },

  REPORTS_CUSTOMER_RETENTION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/customer_retention',
      href: accessRoutes('/reports/customer_retention'),
      title: 'Report',
    },
  },

  REPORTS_APPOINTMENT_CANCELLATION: {
    main: {
      icon: <SettingHomeSvg />,
      path: '/reports/appointment_cancellation',
      href: accessRoutes('/reports/appointment_cancellation'),
      title: 'Report',
    },
  },

  AUTH: {
    main: {
      path: '/auth',
      href: accessRoutes('/auth'),
      title: 'auth',
    },
    login: {
      path: '/auth/login',
      href: accessRoutes('/auth/login'),
      title: 'login',
    },
    forgot: {
      path: '/auth/forgot',
      href: accessRoutes('/auth/forgot'),
      title: 'forgot',
    },
  },
} as const;


export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: (
        <QueryParamProvider adapter={ReactRouter6Adapter}>
          <Providers>
            <Outlet />
          </Providers>
        </QueryParamProvider>
      ),
      children: [
        {
          path: defineRoutes(ROUTES.AUTH.main.path),
          element: (<AuthLayout />),
          children: [
            {
              path: defineRoutes(ROUTES.AUTH.login.path),
              element: (

                <LoginScreen />

              ),
            },
            {
              path: defineRoutes(ROUTES.AUTH.forgot.path),
              element: (
                <ForgotScreen />
              ),
            },
          ],
        },
        {
          path: defineRoutes(ROUTES.DASHBOARD.main.path),
          element: (
            <MainLayout />
          ),
          children: [
            {
              path: defineRoutes(ROUTES.DASHBOARD.main.path) + '/',
              element: (
                <MainDashboardScreen />
              ),
            },
            {
              path: defineRoutes(ROUTES.USER_PROFILE_DASHBOARD.main.path) + '/',
              element: <UserProfile />,
            },
            {
              path: defineRoutes(ROUTES.APPOINTMENT.main.path) + '/',
              element: <MainAppointmentScreen />,
            },
            {
              path: defineRoutes(ROUTES.ADD_CUSTOMER.main.path) + '/',
              element: <AddCustomerScreen />,
            },
            {
              path: defineRoutes(ROUTES.EDIT_CUSTOMER.main.path) + '/',
              element: <AddCustomerScreen />,
            },
            {
              path: defineRoutes(ROUTES.CUSTOMER_DETAILS.main.path) + '/',
              element: <CustomerDetailsScreen />,
            },
            {
              path:
                defineRoutes(ROUTES.APPOINTMENT_CUSTOMER_DETAILS.main.path) +
                '/',
              element: <MainAppointmentScreen />,
            },
            {
              path:
                defineRoutes(ROUTES.CUSTOMER_DETAILS_HISTORY.main.path) + '/',
              element: <CustomerDetailsHistory />,
            },
            {
              path:
                defineRoutes(ROUTES.CUSTOMER_DETAILS_ALL_MEMBERSHIP.main.path) +
                '/',
              element: <CustomerDetailsAllMembeship />,
            },
            {
              path: defineRoutes(ROUTES.CUSTOMER.main.path) + '/',
              element: (
                <MainCustomerScreen />
              ),
            },
            {
              path: defineRoutes(ROUTES.EMPLOYEES.main.path) + '/',
              element: (
                <MainEmployeesScreen />
              ),
              children: [
                {
                  path: defineRoutes(ROUTES.EMPLOYEES_HOME.main.path),
                  element: <EmployeeHome />,
                },
                {
                  path: defineRoutes(ROUTES.EMPLOYEES_ADD.main.path),
                  element: <AddEmployee edit={false} />,
                },
                {
                  path: defineRoutes(ROUTES.EMPLOYEES_INFO.main.path),
                  element: <EmployeeInfo />,
                },
              ],
            },
            {
              path: defineRoutes(ROUTES.PRODUCT.main.path) + '/',
              element: (
                <MainProductScreen />
              ),
              children: [
                {
                  path: defineRoutes(ROUTES.PRODUCT_HOME.main.path),
                  element: <ProductHome />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_ADD.main.path),
                  element: <AddProduct />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_ADD_ADD_BRAND.main.path),
                  element: <AddProductBrand />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_ADD_ADD_CATEGORY.main.path),
                  element: <AddProductCategory />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_ADD_ADD_VENDOR.main.path),
                  element: <AddProductVendor />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_Edit_VENDOR.main.path),
                  element: <AddProductVendor />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_NEW_PURCHASE.main.path),
                  element: <NewPurchaseOrder />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PRODUCT_ADD_NEW_PURCHASE_ORDER.main.path
                  ),
                  element: <Products />,
                },

                {
                  path: defineRoutes(ROUTES.PRODUCT_PRODUCTS.main.path),
                  element: <ProductList />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_PURCHASE_ORDER.main.path),
                  element: <PurchaseOrder />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_EDIT.main.path),
                  element: <AddProduct />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PRODUCT_PURCHASE_SEND_READY.main.path
                  ),
                  element: <PurchaseSendReady />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PRODUCT_PURCHASE_CHECKOUT.main.path
                  ),
                  element: <ProductPurchaseCheckout />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PRODUCT_PURCHASE_CHECKOUT_.main.path
                  ),
                  element: <ProductPurchaseCheckout />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PRODUCT_PURCHASE_RECEIVED.main.path
                  ),
                  element: <ProductPurchaseCheckout />,
                },
                {
                  path: defineRoutes(ROUTES.PRODUCT_DETAILS.main.path),
                  element: <ProductDetails />,
                },
              ],
            },
            {
              path: defineRoutes(ROUTES.REPORTS.main.path) + '/',
              element: (
                <MainReportsScreen />
              ),
              children: [
                {
                  path: defineRoutes(ROUTES.REPORTS_SALES_REPORT.main.path),
                  element: <SalesReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_CUSTOMER_REPORT.main.path),
                  element: <CustomerReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_LOST_CUSTOMER_REPORT.main.path),
                  element: <LostCustomerReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_EMAIL_MARKETTING_REPORT.main.path),
                  element: <EmailMarkettingReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_TEXT_MARKETTING_REPORT.main.path),
                  element: <TextMarkettingReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_SALES_BRAND_REPORT.main.path),
                  element: <SalesBrandReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_SALES_TYPE_REPORT.main.path),
                  element: <SalesTypeReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PENDING_SHIPMENT_REPORT.main.path),
                  element: <PendingShipmentReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_COMBINED_INVENTORY_REPORT.main.path),
                  element: <CombinedInventoryReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_APPOINTMENT_SUMMARY_REPORT.main.path),
                  element: <AppointmentSummaryReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_BOOKING_PERCENTAGE_REPORT.main.path),
                  element: <BookingPercentageReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_NO_SHOWS_CUSTOMER.main.path),
                  element: <NoShowsReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_NEW_CUSTOMER.main.path),
                  element: <NewCustomerReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_SERVICE_SALES.main.path),
                  element: <ServiceSales />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PRODUCT_SALES.main.path),
                  element: <ProductSales />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_SALES_FORCAST_REPORT.main.path
                  ),
                  element: <SalesForcastReport />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_EMPLOYEE_SALES_REPORT.main.path
                  ),
                  element: <EmployeeSalesReport />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_BOOKING_REBOOKING_REPORT.main.path
                  ),
                  element: <BookingRebookingReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_DAYS_OFF.main.path),
                  element: <DaysOff />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_GIFT_CARD_USAGE.main.path),
                  element: <GiftCardUsage />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_GIFT_CARD_SALES.main.path),
                  element: <GiftCardSales />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_MEMBERSHIP_SALES.main.path),
                  element: <MembershipSales />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_MEMBERSHIP_CANCELLATION.main.path
                  ),
                  element: <MembershipCancellation />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PACKAGE_SUMMARY.main.path),
                  element: <PackageSummary />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PACKAGE_SALES.main.path),
                  element: <PackageSales />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_MANUAL_PACKAGE_SALES.main.path
                  ),
                  element: <ManualPackageSales />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PAYMENT_SUMMARY.main.path),
                  element: <PaymentSummary />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_PAYMENT_DETAILS.main.path),
                  element: <PaymentDetails />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_REFUND.main.path),
                  element: <Refund />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_PRODUCT_INVENTORY.main.path
                  ),
                  element: <ProductInventory />,
                },
                {
                  path: defineRoutes(
                    ROUTES.PURCHASE_DETAILS_REPORT.main.path
                  ),
                  element: <PurchaseDetails />,
                },
                {
                  path: defineRoutes(
                    ROUTES.STOCK_VALUE_REPORT.main.path
                  ),
                  element: <StockValue />,
                },
                {
                  path: defineRoutes(
                    ROUTES.ITEM_PURCHASE_REPORT.main.path
                  ),
                  element: <ItemPurchase />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_BACKBAR_REPORT.main.path),
                  element: <BackbarReport />,
                },
                {
                  path: defineRoutes(ROUTES.REPORTS_CASH_FLOW.main.path),
                  element: <Cashflow />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_BUSINESS_INTELIGENCE.main.path
                  ),
                  element: <BusinessInteligence />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_BUSINESS_INTELIGENCE_FORCAST.main.path
                  ),
                  element: <BusinessInteligenceForcast />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_BUSINESS_INTELIGENCE_SALES.main.path
                  ),
                  element: <BusinessInteligenceSales />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_CUSTOMER_RETENTION.main.path
                  ),
                  element: <CustomerRetention />,
                },
                {
                  path: defineRoutes(
                    ROUTES.REPORTS_APPOINTMENT_CANCELLATION.main.path
                  ),
                  element: <AppointmentCancellation />,
                },
              ],
            },
            {
              path: defineRoutes(ROUTES.SERVICES.main.path) + '/',
              element: <MainServicesScreen />,
              children: [
                {
                  path: defineRoutes(ROUTES.SERVICES_HOME.main.path),
                  element: <ServiceHome />,
                },
                {
                  path: defineRoutes(ROUTES.SERVICES_ADD.main.path),
                  element: <AddService />,
                },
                {
                  path: defineRoutes(ROUTES.CATEGORY_ADD.main.path),
                  element: <AddCategory />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SERVICE_MAIN_CATEGORY_SCREEN.main.path
                  ),
                  element: <CategoryScreen />,
                  children: [
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_CATEGORY_DETAIL.main.path
                      ),
                      element: <Category />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_CATEGORY_ADVANCED.main.path
                      ),
                      element: <AdvanceCategory />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_CATEGORY_ADVANCED_EDIT.main.path
                      ),
                      element: <AdvanceCategoryEdit />,
                    },
                  ],
                },
                {
                  path: defineRoutes(
                    ROUTES.SERVICE_CATEGORY_DETAIL_ADVANCE.main.path
                  ),
                  element: <AdvanceCategory />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SERVICE_CATEGORY_DETAIL_EDIT.main.path
                  ),
                  element: <EditCategory />,
                },
                {
                  path: defineRoutes(ROUTES.SERVICE_CATEGORY_SCREEN.main.path),
                  element: <ServiceCategoryScreen />,
                  children: [
                    {
                      path: defineRoutes(ROUTES.SERVICE_DETAILS.main.path),
                      element: <ServiceDetails />,
                    },
                    {
                      path: defineRoutes(ROUTES.SERVICE_LOCATION.main.path),
                      element: <ServiceLocation />,
                    },
                    {
                      path: defineRoutes(ROUTES.SERVICE_DETAILS_EDIT.main.path),
                      element: <AddService />,
                    },
                    {
                      path: defineRoutes(ROUTES.SERVICE_Employee.main.path),
                      element: <ServiceEmployee />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_OnlineBooking.main.path
                      ),
                      element: <ServiceOnlineBooking />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_CUSTOMIZATION.main.path
                      ),
                      element: <ServiceCustomization />,
                    },
                    {
                      path: defineRoutes(ROUTES.SERVICE_RESOURCES.main.path),
                      element: <ServiceResources />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_ONLINEBOOKING_EDIT.main.path
                      ),
                      element: <ServiceEditOnlineBooking />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_ADD_RESOURCES_REQUIREMENT.main.path
                      ),
                      element: <AddResourceRequirement />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SERVICE_ADD_OPTION_GROUP.main.path
                      ),
                      element: <AddOptionGroup />,
                    },
                  ],
                },
              ],
            },
            {
              path: defineRoutes(ROUTES.SETTING_HOME.main.path) + '/',
              element: <SettingHome />,
            },
            {
              path: defineRoutes(ROUTES.SETTING.main.path) + '/',
              element: <MainSettingScreen />,
              children: [
                {
                  path:
                    defineRoutes(ROUTES.SETTING_MEMBERSHIP_HOME.main.path) +
                    '/',
                  element: <MembershipHome />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_ADD_MEMBERSHIP.main.path) + '/',
                  element: <AddMemberShip />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_MEMBERSHIP.main.path) + '/',
                  element: <Membership />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_PACKAGE_SETUP.main.path) + '/',
                  element: <PackageSetup />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.path) +
                    '/',
                  element: <AddPackageSetup edit={false} />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_ADD_COMBO_SETUP.main.path) +
                    '/',
                  element: <AddComboSetup edit={false} />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_EDIT_PACKAGE_SETUP.main.path) +
                    '/',
                  element: <AddPackageSetup edit={true} />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_EDIT_COMBO_SETUP.main.path) +
                    '/',
                  element: <AddComboSetup edit={true} />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_PACKAGE_DETAIL.main.path) + '/',
                  element: <EachPackageDetails />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_COMBO_DETAIL.main.path) + '/',
                  element: <EachComboDetails />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_PACKAGE_LIST.main.path) + '/',
                  element: <PackageList />,
                },
                {
                  path:
                    defineRoutes(
                      ROUTES.SETTING_MANUAL_PACKAGE_DETAILS.main.path
                    ) + '/',
                  element: <PackagDetails />,
                },
                {
                  path:
                    defineRoutes(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.path) +
                    '/',
                  element: <AddManualPackage />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_BUSSINES_DETAILS.main.path),
                  element: <BusinessDetails />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_BRANCHES.main.path),
                  element: <Branches />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_ADD_BRANCHES.main.path),
                  element: <AddBranch />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_EDIT_BRANCHES.main.path),
                  element: <AddBranch />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_PHONE_NUMBERS.main.path),
                  element: <PhoneNumbers />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_LOGO_AND_BRANDING.main.path
                  ),
                  element: <LogoAndBranding />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_ADVANCED_SETTING.main.path),
                  element: <AdvancedSetting />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_TODO_LIST.main.path),
                  element: <ToDoList />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_ADD_TODO_LIST.main.path),
                  element: <AddToDo />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_EXPENSES.main.path),
                  element: <Expenses />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_ADD_EXPENSES.main.path),
                  element: <AddExpense />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_EDIT_EXPENSES.main.path),
                  element: <EditExpense />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_FORM_TEMPLATE.main.path),
                  element: <FormTemplateHome />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_ADD_FORM_TEMPLATE.main.path
                  ),
                  element: <AddFormTemplate />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_FORM_TEMPLATE_SCREEN.main.path
                  ),
                  element: <FormTemplateScreen />,
                  children: [
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_DETAIL.main.path
                      ),
                      element: <FormTemplateDetail />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_FORM_FIELD.main.path
                      ),
                      element: <FormTemplateFormField />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_ADVANCE.main.path
                      ),
                      element: <FormTemplateAdvance />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_Preview.main.path
                      ),
                      element: <FormTemplatePreview />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_NAME_FORM_CHANGE.main.path
                      ),
                      element: <FormNameChange onCancel={undefined} onChange={undefined} loading={undefined} />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_EMAIL_FORM_CHANGE.main.path
                      ),
                      element: <FormEmailChange />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_PHONE_NUMBER_FORM_CHANGE
                          .main.path
                      ),
                      element: <FormPhoneNumberChange loading={undefined} onCancel={undefined} onChange={undefined} />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_FORM_TEMPLATE_ANSWER_FORM_CHANGE.main
                          .path
                      ),
                      element: <FormAnswerChange loading={undefined} onCancel={undefined} onChange={undefined} type={undefined} title={undefined} />,
                    },
                  ],
                },
                {
                  path: defineRoutes(ROUTES.SETTING_RESOURCES_HOME.main.path),
                  element: <ResourcesHome />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_RESOURCES_ADD.main.path),
                  element: <AddEditResource edit={false} />,
                },
                {
                  path: defineRoutes(ROUTES.SETTING_RESOURCES_EDIT.main.path),
                  element: <AddEditResource edit={true} />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_RESOURCES_ADD_GROUP.main.path
                  ),
                  element: <AddGroupResource edit={false} />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_RESOURCES_EDIT_GROUP.main.path
                  ),
                  element: <AddGroupResource edit={true} />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_RESOURCES_SCREEN_GROUP.main.path
                  ),
                  element: <ResourceGroupScreen />,
                  children: [
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_SCREEN_GROUP_DETAIL.main.path
                      ),
                      element: <ResourceGroupDetails />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_SCREEN_GROUP_ADVANCED.main.path
                      ),
                      element: <ResourceGroupAdvanced />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_GROUP_EDIT_ADVANCED.main.path
                      ),
                      element: <ResourceEditAdvancedPage />,
                    },
                  ],
                },
                {
                  path: defineRoutes(ROUTES.SETTING_RESOURCES_SCREEN.main.path),
                  element: <ResourceScreen />,
                  children: [
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_SCREEN_DETAILS.main.path
                      ),
                      element: <ResourceDetails />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_SCREEN_SCHEDULE.main.path
                      ),
                      element: <ResourceSchedule />,
                    },
                    {
                      path: defineRoutes(
                        ROUTES.SETTING_RESOURCES_SCREEN_SERVICES.main.path
                      ),
                      element: <ResourceServices />,
                    },
                  ],
                },
              ],
            },
            {
              path: defineRoutes(ROUTES.SETTING_TIME_CLOCK_HOME.main.path),
              element: <TimeClock />,
            },
            // {
            //   path: defineRoutes(ROUTES.SETTING_TIME_CLOCK_APPROVAL.main.path),
            //   element: <TimeClockApproval />,
            // },
            // {
            //   path: defineRoutes(ROUTES.SETTING_TIME_CLOCK_CLOCKIN.main.path),
            //   element: <TimeClockPin />,
            // },
            // {
            //   path: defineRoutes(ROUTES.SETTING_TIME_CLOCK_CHECK_IN.main.path),
            //   element: <TimeClockCheckedIn />,
            // },
            {
              path: defineRoutes(ROUTES.SETTING_TIME_CLOCK_TABLE.main.path),
              element: <TimeClockTable />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_GIFT_CARD_SCREEN.main.path),
              element: <GiftCardScreen />,
              children: [
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_GIFTCARDS.main.path
                  ),
                  element: <GiftCardsTable />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_ONLINESALES.main.path
                  ),
                  element: <GiftCArdsOnlineSales />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_ARTWORK.main.path
                  ),
                  element: <GiftCardsArtwork />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_PREFERENCES.main.path
                  ),
                  element: <GiftCardsPreferences />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_PROMOTION.main.path
                  ),
                  element: <GiftCardsPromotion />,
                },
                {
                  path: defineRoutes(
                    ROUTES.SETTING_GIFT_CARD_SCREEN_NEW_GIFT_PROMOTION.main.path
                  ),
                  element: <NewGiftPromotion />,
                },
              ],
            },

            {
              path: defineRoutes(
                ROUTES.SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES.main
                  .path
              ),
              element: <DisplayPreferences />,
            },
            {
              path: defineRoutes(
                ROUTES
                  .SETTING_CALENDAR_APPOINTMENT_DISPLAY_PREFERENCES_SPECIAL_HOURS
                  .main.path
              ),
              element: <SetSpecialHoursPage />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_CALENDAR_APPOINTMENT_SCHEDULING_OPTIONS.main.path
              ),
              element: <SchedulingOptions />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_CALENDAR_APPOINTMENT_CANCELLATIONS.main.path
              ),
              element: <Cancellations />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_CALENDAR_APPOINTMENT_QUICK_TOOLS.main.path
              ),
              element: <QuickTools />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_ONLINE_BOOKING_SETUPINTEGRATION.main.path
              ),
              element: <SetupIntegration />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_ONLINE_BOOKING_PREFERENCES.main.path
              ),
              element: <Preferences />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_ONLINE_BOOKING_EMPLOYEE_SECTION.main.path
              ),
              element: <EmployeeSection />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_CASH_DRAWER_HOME.main.path),
              element: <CashDrawerHome />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_CASH_DRAWER_TABLE.main.path),
              element: <CashDrawerTable />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_PAYROLL_HOME.main.path),
              element: <PayrollHome />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_PAYMENT_CHECKOUT_RECEIPT_SETTING.main.path
              ),
              element: <PaymentCheckoutReceiptSetting />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_PAYMENT_CHECKOUT_INVOICES.main.path
              ),
              element: <PaymentCheckoutInvoices />,
            },
            {
              path: defineRoutes(
                ROUTES.APPOINTMENT_PAYMENT_CHECKOUT_INVOICES.main.path
              ),
              element: <PaymentCheckoutInvoicesCopy />,
            },

            {
              path: defineRoutes(
                ROUTES.SETTING_PAYMENT_CHECKOUT_BACKBAR.main.path
              ),
              element: <PaymentCheckoutBackBar />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_PAYMENT_CHECKOUT_ADVANCED_SETTING.main.path
              ),
              element: <PaymentCheckoutAdvancedSetting />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_MARKETING_HOME.main.path),
              element: <EmailAndTextMarketingHome />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN.main
                  .path
              ),
              element: <EmailAndTextMarketing edit={false} />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_EMAIL_AND_TEXT_MARKETING_CAMPAIGN_EDIT
                  .main.path
              ),
              element: <EmailAndTextMarketing edit={true} />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_MARKETING_CONTENT.main.path),
              element: <ContentMarketing />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_TEXT_CONTENT.main.path
              ),
              element: <TextContent edit={false} />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_TEXT_CONTENT_EDIT.main.path
              ),
              element: <TextContent edit={true} />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_TEXT_CONTENT_PREVIEW.main.path
              ),
              element: <TextPreviewContent />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_CAMPAIGN_SETTING.main.path
              ),
              element: <CampaignMarketingSetting />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_CAMPAIGN_TABLE.main.path
              ),
              element: <MarketingCampaignTablePage />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_PHOTOS_HOME.main.path
              ),
              element: <PhotosHome />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_INTEGRATIONS_HOME.main.path
              ),
              element: <IntegrationsHome />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_GOOGLE_ANALYTICS.main.path
              ),
              element: <GoogleAnalytics />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MARKETING_PHOTOS_PAGE.main.path
              ),
              element: <PhotoPage />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DISCOUNT_TABLE.main.path),
              element: <DiscountTablePage />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_DISCOUNT_POINT_SETTING.main.path
              ),
              element: <PointSettingPage />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DISCOUNT_ADD.main.path),
              element: <AddDiscountPage edit={false} />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DISCOUNT_EDIT.main.path),
              element: <AddDiscountPage edit={true} />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DISCOUNT_ADD_TABLE.main.path),
              element: <AddNewDiscountTablePage />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DAILY_DEALS_TABLE.main.path),
              element: <DailyDealsTablePage />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DAILY_DEALS_ADD.main.path),
              element: <AddDailyDealPage edit={false} />,
            },
            {
              path: defineRoutes(ROUTES.SETTING_DAILY_DEALS_EDIT.main.path),
              element: <AddDailyDealPage edit={true} />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_DAILY_DEALS_ADD_TABLE.main.path
              ),
              element: <AddNewDailyDealsTablePage />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_BOOKING.main.path
              ),
              element: <AppointmentBookedPage />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_SCHEDULE_RESCHEDULE.main.path
              ),
              element: <ScheduleReschedule />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_APPOINTMENT_CANCELLED.main.path
              ),
              element: <AppointmentCancelled />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_FORM_SUBMITTED.main.path
              ),
              element: <FormSubmitted />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_WAIT_LIST_ENTRIES.main.path
              ),
              element: <WaitlistEntries />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_CHECK_IN_PROCESS.main.path
              ),
              element: <CheckInProcess />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_SALE_CLOSED.main.path
              ),
              element: <SaleClosed />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_GIFT_CARDS.main.path
              ),
              element: <GiftCards />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_SETTING_MEMBERSHIPS.main.path
              ),
              element: <Memberships />,
            },
            {
              path: defineRoutes(
                ROUTES.SETTING_MESSAGE_ADVANCED_SETTINGS.main.path
              ),
              element: <AdvancedSettings />,
            },
          ],
        },
      ],
    },
  ],
  {
    basename: '/v1',
  }
);

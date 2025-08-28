import React, { Suspense, useState, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import moment from 'moment';
import './styles/App.css';
import './styles/scss/main.scss';
import './common/helpers/main';
import 'react-tooltip/dist/react-tooltip.css';
import 'font-awesome/css/font-awesome.min.css';
import ProtectedRoute from './common/helpers/ProtectedRoute';
import ProtectedRouteSuperAdmin from './common/helpers/ProtectedRouteSuperAdmin';
import ProtectedRouteRegistration from './common/helpers/ProtectedRouteRegistration';
import ProtectedRouteAdmin from './common/helpers/ProtectedRouteAdmin';
import { GetAccounts } from './common/api-collection/TenantAdmin/Accounts';
import {
  GetOrganizationProfile,
  GetSassAdminProfile,
} from './common/api-collection/TenantAdmin/Organization Profile';
import {
  clearLocalStorage,
  getAuthData,
  getToken,
  isSuperAdminFunction,
  setAccountDetails,
  setProfileDetails,
} from './common/helpers/utils';

const SignIn = React.lazy(() => import('./features/AuthenticationMethods/pages/SignIn'));
const SignupMethodsCommChat = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/SignupMethodsCommChat')
);
// Admin
const LiveDashboard = React.lazy(() => import('./features/GsoftAdmin/pages/LiveDashboard'));
const SettingsSuperAdmin = React.lazy(() =>
  import('./features/SettingsNew/pages/SettingsSuperAdmin')
);
const ReportsAndAnalytics = React.lazy(() =>
  import('./features/GsoftAdmin/pages/ReportsAndAnalytics')
);
const Documentation = React.lazy(() => import('./features/GsoftAdmin/pages/Documentation'));
const UnderlyingDataCallTrafficAnalysis = React.lazy(() =>
  import(
    './features/GsoftAdmin/components/ReportsAndAnalytics/underlyingData/UnderlyingDataCallTrafficAnalysis'
  )
);
const TenantManagement = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantManagement')
);
const TenantAdd = React.lazy(() => import('./features/CommAdminCentre/pages/tenant/TenantAdd'));
const CommonTenantManageMobileSidebar = React.lazy(() =>
  import('./features/CommAdminCentre/components/tenant/CommonTenantManageMobileSidebar')
);
const TenantDetails = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantDetails')
);
const TenantUserAdd = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantUserAdd')
);
const TenantKycVerify = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantKycVerify')
);
const TenantKycCertificate = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantKycCertificate')
);
const TenantPlanUpdationDetails = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantPlanUpdationDetails')
);
const TenantChangePlan = React.lazy(() =>
  import('./features/CommAdminCentre/pages/tenant/TenantChangePlan')
);
const InvoiceAndPayments = React.lazy(() =>
  import('./features/GsoftAdmin/pages/InvoiceAndPayments')
);
const EditTemplatePurchaseInvoice = React.lazy(() =>
  import(
    './features/GsoftAdmin/components/InvoiceAndPayments/editTemplatePurchaseInvoice/EditTemplatePurchaseInvoice'
  )
);
const TaxInvoice = React.lazy(() =>
  import('./features/GsoftAdmin/components/InvoiceAndPayments/TaxInvoice')
);
const InvoiceAndPaymentsMobileSidebar = React.lazy(() =>
  import('./features/GsoftAdmin/components/InvoiceAndPayments/InvoiceAndPaymentsMobileSidebar')
);
const AgentsDepartments = React.lazy(() => import('./features/CommVoice/pages/AgentsDepartments'));
// const AgentsDepartments = React.lazy(() => import('./features/CommVoice/pages/agents-and-departments/AgentsDepartments'));

const AgentProfile = React.lazy(() => import('./features/CommVoice/pages/AgentProfile'));
const AddAndEditAgent = React.lazy(() => import('./features/CommVoice/pages/AddAndEditAgent'));
const Subscription = React.lazy(() => import('./features/Subscription/pages/Subscription'));
const PlansBilling = React.lazy(() => import('./features/Subscription/pages/PlansBilling'));
const EditPlan = React.lazy(() => import('./features/Subscription/pages/EditPlan'));
// const ContactCompanyManagement = React.lazy(() => import('./features/CommVoice/pages/ContactCompanyManagement'));
const ContactCompanyManagement = React.lazy(() =>
  import('./features/CommVoice/pages/contact-company-management/ContactCompanyManagement')
);
// const ContactCompanyProfile = React.lazy(() => import('./features/CommVoice/pages/ContactCompanyProfile'));
const ContactCompanyProfile = React.lazy(() =>
  import('./features/CommVoice/pages/contact-company-management/ContactCompanyProfile')
);
// const ContactUserProfile = React.lazy(() => import('./features/CommVoice/pages/ContactUserProfile'));
const ContactUserProfile = React.lazy(() =>
  import('./features/CommVoice/pages/contact-company-management/ContactUserProfile')
);

const CallFlowIndexPage = React.lazy(() =>
  import('./features/CommVoiceAdmin/pages/CallFlowIndexPage')
);
const TestFlow = React.lazy(() => import('./features/TestFlow/TestFlow'));
const CallFlowTemplate = React.lazy(() => import('./features/CommVoice/pages/CallFlowTemplate'));
const CallFlowComponent = React.lazy(() => import('./features/CommVoice/pages/CallFlowComponent'));
const CallFlowMenuOptions = React.lazy(() =>
  import('./features/CommVoice/pages/CallFlowMenuOptions')
);
const CallFlowAdminMobile = React.lazy(() =>
  import('./features/CommVoice/pages/CallFlowAdminMobile')
);
const VendorManagement = React.lazy(() => import('./features/CommVoice/pages/VendorManagement'));
const VendorPlansAndPackgesMobile = React.lazy(() =>
  import('./features/CommVoice/pages/VendorPlansAndPackgesMobile')
);
const VendorViewCarriers = React.lazy(() =>
  import('./features/CommVoice/pages/VendorViewCarriers')
);
const VendorAccountDue = React.lazy(() => import('./features/CommVoice/pages/VendorAccountDue'));
const VendorCarrierMRC = React.lazy(() => import('./features/CommVoice/pages/VendorCarrierMRC'));
const VendorViewLocalSwitch = React.lazy(() =>
  import('./features/CommVoice/pages/VendorViewLocalSwitch')
);
const VendorCarrierUsage = React.lazy(() =>
  import('./features/CommVoice/pages/VendorCarrierUsage')
);
const CarrierMrcDetails = React.lazy(() => import('./features/CommVoice/pages/CarrierMrcDetails'));
const VendorCarrierBatch = React.lazy(() =>
  import('./features/CommVoice/pages/VendorCarrierBatch')
);
const VendorBatchLotDetails = React.lazy(() =>
  import('./features/CommVoice/pages/VendorBatchLotDetails')
);
const VendorBatchMRCDetails = React.lazy(() =>
  import('./features/CommVoice/pages/VendorBatchMRCDetails')
);
const vendorLotMrcDetails = React.lazy(() =>
  import('./features/CommVoice/pages/vendorLotMrcDetails')
);
const VendorLotLocalSwitch = React.lazy(() =>
  import('./features/CommVoice/pages/VendorLotLocalSwitch')
);
const NewVendorLot = React.lazy(() => import('./features/CommVoice/pages/NewVendorLot'));
const VendorCarrierAddPlan = React.lazy(() =>
  import('./features/CommVoice/pages/VendorCarrierAddPlan')
);
const VendorCarrierExportPreview = React.lazy(() =>
  import('./features/CommVoice/pages/VendorCarrierExportPreview')
);
const VendorDid = React.lazy(() => import('./features/CommVoice/pages/VendorDid'));
const VendorDidExportPreview = React.lazy(() =>
  import('./features/CommVoice/pages/VendorDidExportPreview')
);

// TenantAdmin
const DashboardIndex = React.lazy(() => import('./features/Home/pages/index'));
const OrganisationDashboard = React.lazy(() =>
  import('./features/CommVoice/pages/organisation-dashboard/OrganisationDashboard')
);
const SettingsCommVoiceAdmin = React.lazy(() =>
  import('./features/SettingsNew/pages/SettingsCommVoiceAdmin')
);
const CallLog = React.lazy(() => import('./features/CommVoice/pages/CallLog'));
const AnalyticsDashboard = React.lazy(() => import('./features/Reports/pages/AnalyticsDashboard'));
const AnalyticsChartPage = React.lazy(() => import('./features/Reports/pages/AnalyticsChartPage'));
const CampaignsVoiceBlast = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignsVoiceBlast')
);
const CampaignsEdit = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignsEdit')
);
const CampaignsCreate = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignsCreate')
);
const CampaignDetails = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignDetails')
);
const CampaignArchived = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignArchived')
);
const CampaignsContacts = React.lazy(() =>
  import('./features/Campaigns/campaigns-contacts/pages/CampaignsContacts')
);
const CampaignSettings = React.lazy(() =>
  import('./features/Campaigns/voice-blast/pages/CampaignSettings')
);
const VoiceLibrary = React.lazy(() => import('./features/CommVoiceAdmin/pages/VoiceLibrary'));
const AgentAvailability = React.lazy(() =>
  import('./features/CommVoiceAdmin/pages/AgentAvailability')
);
const AgentTimeSlot = React.lazy(() => import('./features/CommVoiceAdmin/pages/AgentTimeSlot'));
const EditAgentTimeSlot = React.lazy(() =>
  import('./features/CommVoiceAdmin/pages/EditAgentTimeSlot')
);
const CallerListPage = React.lazy(() => import('./features/CommVoiceAdmin/pages/CallerListPage'));
const CallBackList = React.lazy(() => import('./features/CommVoiceAdmin/pages/CallBackList'));
const ApiLibrary = React.lazy(() => import('./features/CommVoiceAdmin/pages/ApiLibrary'));
const VirtualNumber = React.lazy(() =>
  import('./features/CommVoice/pages/virtual-number/VirtualNumber')
);
const BuyVirtualNumber = React.lazy(() =>
  import('./features/CommVoice/pages/virtual-number/BuyVirtualNumber')
);
const PurchaseSummary = React.lazy(() =>
  import('./features/CommVoice/pages/virtual-number/PurchaseSummary')
);
const Payment = React.lazy(() => import('./features/CommVoice/pages/virtual-number/Payment'));
const AccountInformation = React.lazy(() =>
  import('./features/CommVoice/pages/AccountInformation')
);
const CommKycDocuments = React.lazy(() => import('./features/CommVoice/pages/CommKycDocuments'));
const GeneralSettings = React.lazy(() => import('./features/CommVoice/pages/GeneralSettings'));
const RolesAndPermissions = React.lazy(() =>
  import('./features/CommVoice/pages/RolesAndPermissions')
);
// const Agent = React.lazy(() => import('./features/CommVoice/pages/Agent'));
const Agent = React.lazy(() => import('./features/CommVoice/pages/role-and-permission/Agent'));
const NewCustomRole = React.lazy(() => import('./features/CommVoice/pages/NewCustomRole'));
const SubscriptionAndBilling = React.lazy(() =>
  import('./features/CommVoiceAdmin/pages/sub-and-billing/SubscriptionAndBilling')
);
const Billing = React.lazy(() => import('./features/CommAdminCentre/pages/Billing'));
const Support = React.lazy(() => import('./features/CommAdminCentre/pages/Support'));
const KycDocuments = React.lazy(() => import('./features/CommVoice/pages/KycDocuments'));

const AccountSecurity = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/AccountSecurity')
);
const EditProfile = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/EditProfile')
);
const EditCompanyProfile = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/EditCompanyProfile')
);
const Integration = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/Integration')
);
const Documents = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/Documents')
);
const NotificationPreference = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/NotificationPreference')
);
const AccountInformations = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/AccountInformations ')
);
const CompanyProfile = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/CompanyProfile')
);
const CommKycDocument = React.lazy(() =>
  import('./features/CommVoiceAdmin/components/account-information/CommKycDocument')
);
const ContactCompanyNew = React.lazy(() => import('./features/CommVoice/pages/ContactCompanyNew'));
const Landing = React.lazy(() => import('./features/CommVoice/pages/Landing'));
const SMSSettings = React.lazy(() => import('./features/CommVoiceAdmin/pages/SMSSettings'));
const SMSDLT = React.lazy(() => import('./features/CommVoiceAdmin/pages/SMSDLT'));
const SMSSenderId = React.lazy(() => import('./features/CommVoiceAdmin/pages/SMSSenderId'));
const SMSTemplate = React.lazy(() => import('./features/CommVoiceAdmin/pages/SMSTemplate'));

const Profile = React.lazy(() => import('./features/CommAdminCentre/pages/Profile'));
const ManageProfile = React.lazy(() => import('./features/CommAdminCentre/pages/ManageProfile'));
const ManageCompany = React.lazy(() => import('./features/CommAdminCentre/pages/ManageCompany'));
const Users = React.lazy(() => import('./features/CommAdminCentre/pages/Users'));
const UsersDetails = React.lazy(() => import('./features/CommAdminCentre/pages/UsersDetails'));
const UsersAssign = React.lazy(() => import('./features/CommAdminCentre/pages/UsersAssign'));
const UsersAdd = React.lazy(() => import('./features/CommAdminCentre/pages/UsersAdd'));
const UsersEdit = React.lazy(() => import('./features/CommAdminCentre/pages/UsersEdit'));
const License = React.lazy(() => import('./features/CommAdminCentre/pages/License'));
const LicenseUsers = React.lazy(() => import('./features/CommAdminCentre/pages/LicenseUsers'));
const Security = React.lazy(() => import('./features/CommAdminCentre/pages/Security'));
const SecurityCreatePolicy = React.lazy(() =>
  import('./features/CommAdminCentre/pages/SecurityCreatePolicy')
);
const SecurityEditPolicy = React.lazy(() =>
  import('./features/CommAdminCentre/pages/SecurityEditPolicy')
);
const SecurityManagePolicy = React.lazy(() =>
  import('./features/CommAdminCentre/pages/SecurityManagePolicy')
);
const SecurityPolicyDetails = React.lazy(() =>
  import('./features/CommAdminCentre/pages/SecurityPolicyDetails')
);
const CommTelephony = React.lazy(() => import('./features/CommVoice/pages/CommTelephony'));
const CommVoiceAdmin = React.lazy(() => import('./features/CommVoiceAdmin/pages/CommVoiceAdmin'));
const PageNotFound = React.lazy(() => import('./features/PageNotFound'));
const ChannelManagement = React.lazy(() =>
  import('./features/CommAdminCentre/pages/channel/ChannelManagement')
);
const ChanneMobileSidebar = React.lazy(() =>
  import('./features/CommAdminCentre/components/channels/ChanneMobileSidebar')
);

// Not Using Routes
const SignInDashboard = React.lazy(() => import('./features/SignIn/SignInDashboard'));
const SignInWithDifferentAccount = React.lazy(() =>
  import('./features/SignIn/SignInWithDifferentAccount')
);
const VerifyUser = React.lazy(() => import('./features/SignIn/VerifyUser'));
const SignInWithSecureLoginLink = React.lazy(() =>
  import('./features/SignIn/SignInWithSecureLoginLink')
);
const SecureLoginRedirection = React.lazy(() => import('./features/SignIn/SecureLoginRedirection'));
const PublicLoginPolicy = React.lazy(() => import('./features/SignIn/PublicLoginPolicy'));
const Accounts = React.lazy(() => import('./features/Settings/pages/Accounts'));
const SubscriptionPlans = React.lazy(() =>
  import('./features/SettingsNew/pages/SubscriptionPlans')
);
const PaymentModes = React.lazy(() => import('./features/SettingsNew/pages/PaymentModes'));
const ChatWidget = React.lazy(() => import('./features/ChatWidget/pages/ChatWidget'));
const NewChatWidget = React.lazy(() => import('./features/ChatWidget/pages/NewChatWidget'));
const ChatWidgetConfigurationPage = React.lazy(() =>
  import('./features/ChatWidget/pages/ChatWidgetConfigurationPage')
);
const SupportWidget = React.lazy(() => import('./features/SupportWidget/pages/SupportWidget'));
const NewSupportWidget = React.lazy(() =>
  import('./features/SupportWidget/pages/NewSupportWidget')
);
const ConfigureWidget = React.lazy(() => import('./features/SupportWidget/pages/ConfigureWidget'));
const TeamInbox = React.lazy(() => import('./features/TeamInbox/pages/TeamInbox'));
const SignupMethodsCommVoice = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/SignupMethodsCommVoice')
);
const CommChatEmailVerification = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/CommChatEmailVerification')
);
const CommChatEmailSuccess = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/CommChatEmailSuccess')
);
const SigninMethodsCommChat = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/SigninMethodsCommChat')
);
const SigninWithoutMethods = React.lazy(() =>
  import('./features/AuthenticationMethods/pages/SigninWithoutMethods')
);
const FreeTrial = React.lazy(() => import('./features/AuthenticationMethods/pages/FreeTrial'));
const Registration = React.lazy(() => import('./features/Registration/Registration'));
const VerifyUserEmail = React.lazy(() => import('./features/Registration/VerifyUserEmail'));

function App() {
  const queryClient = new QueryClient();
  const [isSignedOut, setIsSignedOut] = useState(true);
  const [idleSessionTimeout, setIdleSessionTimeout] = useState();
  const [lasteActiveAT, setLasteActiveAt] = useState();
  const [currentTime, setCurrentTime] = useState();
  const isSuperAdmin = isSuperAdminFunction();

  const timerFunction = () => {
    setInterval(() => {
      setCurrentTime(moment().format('HH:mm:ss'));
    }, 1000);
  };

  const timeInterval = async (lastActiveAt) => {
    const format = 'HH:mm:ss';
    const endTime = moment(lastActiveAt, format).add(idleSessionTimeout, 'minutes');
    const endMoment = endTime?.format('HH:mm:ss');
    const condition = moment(endMoment, format).isBefore(moment(currentTime, format));
    if (condition && isSignedOut === false && idleSessionTimeout) {
      await clearLocalStorage().then(() => {
        window.location.reload();
        setIsSignedOut(true);
      });
    }
    // if (isSignedOut === false && idleSessionTimeout) {
    // }
    return null;
  };

  const resetIdleTimer = () => {
    setLasteActiveAt(moment().format('HH:mm:ss'));
  };

  useEffect(() => {
    setIsSignedOut(false);
    timerFunction();
    setIdleSessionTimeout(getAuthData()?.idle_session_timeout_minutes);
    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    return () => {
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
    };
  }, []);

  useEffect(() => {
    const loginProfileHandler = isSuperAdmin ? GetSassAdminProfile : GetOrganizationProfile;
    if (getToken()) {
      GetAccounts()?.then((res) => {
        setAccountDetails(res);
      });
      loginProfileHandler().then((value) => {
        setProfileDetails(value);
      });
    }
  }, []);

  useEffect(() => {
    if (lasteActiveAT) {
      timeInterval(lasteActiveAT);
    }
  }, [lasteActiveAT, currentTime]);

  return (
    <Suspense>
      <div className="App">
        <QueryClientProvider client={queryClient}>
          <Routes>
            {/* AUTH  */}
            <Route path="/" element={<Navigate to="/landing-page" replace />} />
            <Route path="/landing-page" element={<ProtectedRoute element={DashboardIndex} />} />
            <Route path="/login-methods">
              <Route
                path="comm-chat"
                element={
                  getToken() ? (
                    <Navigate to="/landing-page" />
                  ) : (
                    <ProtectedRouteRegistration element={SignupMethodsCommChat} />
                  )
                }
              />
              <Route path=":module/sign-in" element={<SignIn />} />
            </Route>

            {/* ADMIN  */}
            <Route path="/gsoft-admin">
              <Route
                path="live-dashboard"
                element={<ProtectedRouteSuperAdmin element={LiveDashboard} />}
              />
              <Route
                path="settings"
                element={<ProtectedRouteSuperAdmin element={SettingsSuperAdmin} />}
              />
              <Route
                path="reports"
                element={<ProtectedRouteSuperAdmin element={ReportsAndAnalytics} />}
              />
              <Route
                path="reports/documentation"
                element={<ProtectedRouteSuperAdmin element={Documentation} />}
              />
              <Route
                path="reports/underlying-data-call-traffic-analysis/"
                element={<ProtectedRouteSuperAdmin element={UnderlyingDataCallTrafficAnalysis} />}
              />
              <Route
                path="invoice-and-payments"
                element={<ProtectedRouteSuperAdmin element={InvoiceAndPayments} />}
              />
              <Route
                path="invoice-and-payments/edit-template-purchase-invoice/:id"
                element={<ProtectedRouteSuperAdmin element={EditTemplatePurchaseInvoice} />}
              />
              <Route
                path="invoice-and-payments/tax-invoice"
                element={<ProtectedRouteSuperAdmin element={TaxInvoice} />}
              />
              <Route
                path="invoice-and-payments-mobile-sidebar"
                element={<ProtectedRouteSuperAdmin element={InvoiceAndPaymentsMobileSidebar} />}
              />
            </Route>

            {/* TENANT ADMIN */}
            <Route path="/settings">
              <Route path="" element={<ProtectedRouteAdmin element={SettingsCommVoiceAdmin} />} />
            </Route>

            {/* TENANT ADMIN */}
            <Route path="/analytics-dashboard">
              <Route path="" element={<ProtectedRouteAdmin element={AnalyticsDashboard} />} />
              <Route
                path="/analytics-dashboard/:id"
                element={<ProtectedRouteAdmin element={AnalyticsChartPage} />}
              />
            </Route>

            {/* TENANT ADMIN */}
            <Route path="/campaigns">
              <Route path="" element={<ProtectedRoute element={CampaignsVoiceBlast} />} />
              <Route
                path="start-voice-blast/:type"
                element={<ProtectedRoute element={CampaignsCreate} />}
              />
              <Route
                path="start-voice-blast/:type/:id"
                element={<ProtectedRoute element={CampaignsEdit} />}
              />
              <Route
                path="voice-blast/archived-campaigns"
                element={<ProtectedRoute element={CampaignArchived} />}
              />
              <Route
                path="voice-blast/campaign-detailed/:type/:id"
                element={<ProtectedRoute element={CampaignDetails} />}
              />
              <Route
                path="campaigns-contacts"
                element={<ProtectedRoute element={CampaignsContacts} />}
              />

              {/* NOT CONNECT  */}
              <Route path="settings" element={<ProtectedRoute element={CampaignSettings} />} />
            </Route>

            <Route path="/comm-admin-centre">
              {/* ADMIN  */}
              <Route
                path="tenant"
                element={<ProtectedRouteSuperAdmin element={TenantManagement} />}
              />
              <Route path="add-tenant" element={<ProtectedRouteSuperAdmin element={TenantAdd} />} />
              <Route
                path="edit-tenant/:id"
                element={<ProtectedRouteSuperAdmin element={TenantAdd} />}
              />
              <Route
                path="tenant-sidebar-mobile"
                element={<ProtectedRouteSuperAdmin element={CommonTenantManageMobileSidebar} />}
              />
              <Route
                path="tenant-details/:id"
                element={<ProtectedRouteSuperAdmin element={TenantDetails} />}
              />
              <Route
                path="add-user"
                element={<ProtectedRouteSuperAdmin element={TenantUserAdd} />}
              />
              <Route
                path="edit-user/:id"
                element={<ProtectedRouteSuperAdmin element={TenantUserAdd} />}
              />
              <Route
                path="kyc-verify/:id"
                element={<ProtectedRouteSuperAdmin element={TenantKycVerify} />}
              />
              <Route
                path="kyc-certificate/:id"
                element={<ProtectedRouteSuperAdmin element={TenantKycCertificate} />}
              />
              <Route
                path="plan-updation-details/:id"
                element={<ProtectedRouteSuperAdmin element={TenantPlanUpdationDetails} />}
              />
              <Route
                path="change-plan/:id"
                element={<ProtectedRouteSuperAdmin element={TenantChangePlan} />}
              />

              {/* TENANT ADMIN */}
              <Route path="" element={<Navigate to="/comm-admin-centre/profile" replace />} />
              <Route path="profile" element={<ProtectedRoute element={Profile} />} />
              <Route path="users" element={<ProtectedRoute element={Users} />} />
              <Route path="license" element={<ProtectedRoute element={License} />} />
              <Route path="billing" element={<ProtectedRoute element={Billing} />} />
              <Route path="support" element={<ProtectedRoute element={Support} />} />

              {/* NOT CONNECT  */}
              <Route path="manage-profile" element={<ProtectedRoute element={ManageProfile} />} />
              <Route path="manage-company" element={<ProtectedRoute element={ManageCompany} />} />
              <Route path="users-details/:id" element={<ProtectedRoute element={UsersDetails} />} />
              <Route path="users-assign" element={<ProtectedRoute element={UsersAssign} />} />
              <Route path="users-add" element={<ProtectedRoute element={UsersAdd} />} />
              <Route path="users-edit/:id" element={<ProtectedRoute element={UsersEdit} />} />
              <Route path="license-users" element={<ProtectedRoute element={LicenseUsers} />} />
              <Route path="security-settings" element={<ProtectedRoute element={Security} />} />
              <Route
                path="create-policy"
                element={<ProtectedRoute element={SecurityCreatePolicy} />}
              />
              <Route
                path="edit-policy/:id"
                element={<ProtectedRoute element={SecurityEditPolicy} />}
              />
              <Route
                path="manage-policy"
                element={<ProtectedRoute element={SecurityManagePolicy} />}
              />
              <Route
                path="policy-details/:id"
                element={<ProtectedRoute element={SecurityPolicyDetails} />}
              />
              <Route path="channel" element={<ProtectedRoute element={ChannelManagement} />} />
              <Route
                path="channel-mobile-sidebar"
                element={<ProtectedRoute element={ChanneMobileSidebar} />}
              />
            </Route>

            <Route path="/comm-telephony">
              <Route path="" element={<ProtectedRoute element={CommTelephony} />} />
              {/* ADMIN  */}
              <Route
                path="agents-departments"
                element={<ProtectedRoute element={AgentsDepartments} />}
              />
              <Route path="agent-profile" element={<ProtectedRoute element={AgentProfile} />} />
              <Route path="agent-profile/:id" element={<ProtectedRoute element={AgentProfile} />} />
              <Route path="add-agent" element={<ProtectedRoute element={AddAndEditAgent} />} />
              <Route
                path="edit-an-agent/:id"
                element={<ProtectedRoute element={AddAndEditAgent} />}
              />
              <Route
                path="plans-billing/subscription/"
                element={<ProtectedRoute element={Subscription} />}
              />
              <Route
                path="plans-billing/subscription/plan-details/:id"
                element={<ProtectedRoute element={PlansBilling} />}
              />
              <Route
                path="plans-billing/subscription/edit-new-plan/:id"
                element={<ProtectedRoute element={EditPlan} />}
              />
              <Route
                path="call-flow-admin/call-flow-template"
                element={<ProtectedRouteSuperAdmin element={CallFlowTemplate} />}
              />
              <Route
                path="call-flow-admin/call-flow-components"
                element={<ProtectedRouteSuperAdmin element={CallFlowComponent} />}
              />
              <Route
                path="call-flow-admin/call-flow-menu-options"
                element={<ProtectedRouteSuperAdmin element={CallFlowMenuOptions} />}
              />
              <Route
                path="call-flow-admin/call-flow-admin-mobile/"
                element={<ProtectedRouteSuperAdmin element={CallFlowAdminMobile} />}
              />
              <Route
                path="vendor-management"
                element={<ProtectedRoute element={VendorManagement} />}
              />
              <Route
                path="vendor-plans-and-packges-mobile"
                element={<ProtectedRoute element={VendorPlansAndPackgesMobile} />}
              />
              <Route
                path="vendor-view-carriers/:id"
                element={<ProtectedRouteSuperAdmin element={VendorViewCarriers} />}
              />
              <Route
                path="vendor-account-due/:groupId"
                element={<ProtectedRouteSuperAdmin element={VendorAccountDue} />}
              />
              <Route
                path="vendor-carrier-mrc/:groupId"
                element={<ProtectedRouteSuperAdmin element={VendorCarrierMRC} />}
              />
              <Route
                path="vendor-carriers-local-switch/:id"
                element={<ProtectedRouteSuperAdmin element={VendorViewLocalSwitch} />}
              />
              <Route
                path="vendor-carrier-usage/:id"
                element={<ProtectedRoute element={VendorCarrierUsage} />}
              />
              <Route
                path="carrier-mrc-details"
                element={<ProtectedRoute element={CarrierMrcDetails} />}
              />
              <Route
                path="vendor-carrier-batch/:id"
                element={<ProtectedRouteSuperAdmin element={VendorCarrierBatch} />}
              />
              <Route
                path="vendor-batch-lot-details/:id"
                element={<ProtectedRouteSuperAdmin element={VendorBatchLotDetails} />}
              />
              <Route
                path="vendor-batch-mrc-details/:batchId"
                element={<ProtectedRouteSuperAdmin element={VendorBatchMRCDetails} />}
              />
              <Route
                path="vendor-lot-mrc-details/:lotId"
                element={<ProtectedRouteSuperAdmin element={vendorLotMrcDetails} />}
              />
              <Route
                path="vendor-lot-local-switchList/:id"
                element={<ProtectedRouteSuperAdmin element={VendorLotLocalSwitch} />}
              />
              <Route
                path="vendor-lot-new-lot"
                element={<ProtectedRouteSuperAdmin element={NewVendorLot} />}
              />
              <Route
                path="vendor-lot-new-lot/:lotId"
                element={<ProtectedRouteSuperAdmin element={NewVendorLot} />}
              />
              <Route
                path="vendor-lot-new-batch-lot/:batchId"
                element={<ProtectedRouteSuperAdmin element={NewVendorLot} />}
              />
              <Route
                path="vendor-lot-new-batch-lot/:lotId/:batchId"
                element={<ProtectedRouteSuperAdmin element={NewVendorLot} />}
              />
              <Route
                path="vendor-carrier-add-plan/:id"
                element={<ProtectedRouteSuperAdmin element={VendorCarrierAddPlan} />}
              />
              <Route
                path="vendor-carrier-export-preview/:id"
                element={<ProtectedRouteSuperAdmin element={VendorCarrierExportPreview} />}
              />
              <Route
                path="vendor-did/:planId/"
                element={<ProtectedRouteSuperAdmin element={VendorDid} />}
              />
              <Route
                path="vendor-did-export-preview/:id"
                element={<ProtectedRouteSuperAdmin element={VendorDidExportPreview} />}
              />

              {/* TENANT ADMIN */}
              <Route path="call-log" element={<ProtectedRoute element={CallLog} />} />
              <Route path="virtual-number" element={<ProtectedRoute element={VirtualNumber} />} />
              <Route
                path="buy-virtual-number"
                element={<ProtectedRoute element={BuyVirtualNumber} />}
              />
              <Route
                path="purchase-summary"
                element={<ProtectedRoute element={PurchaseSummary} />}
              />
              <Route path="payment" element={<ProtectedRoute element={Payment} />} />
              <Route
                path="account-information"
                element={<ProtectedRoute element={AccountInformation} />}
              />
              <Route
                path="comm-kyc-documents"
                element={<ProtectedRoute element={CommKycDocuments} />}
              />
              <Route
                path="general-settings"
                element={<ProtectedRoute element={GeneralSettings} />}
              />
              <Route
                path="roles-and-permissions"
                element={<ProtectedRoute element={RolesAndPermissions} />}
              />
              <Route path="agent" element={<ProtectedRoute element={Agent} />} />
              <Route
                path="new-customer-role"
                element={<ProtectedRoute element={NewCustomRole} />}
              />

              {/* ADMIN ,TENANT ADMIN ,USER  */}
              <Route
                path="contact-company-management"
                element={<ProtectedRoute element={ContactCompanyManagement} />}
              />
              <Route
                path="contact-user-profile/:id"
                element={<ProtectedRoute element={ContactUserProfile} />}
              />
              <Route
                path="contact-company-profile/:id"
                element={<ProtectedRoute element={ContactCompanyProfile} />}
              />

              {/* NOT CONNECTED  */}
              <Route path="kyc-documents" element={<ProtectedRoute element={KycDocuments} />} />
              <Route
                path="contact-company-new"
                element={<ProtectedRoute element={ContactCompanyNew} />}
              />
              <Route path="landing" element={<ProtectedRoute element={Landing} />} />
            </Route>

            <Route path="/comm-voice-admin">
              <Route path="" element={<ProtectedRoute element={CommVoiceAdmin} />} />
              {/* ADMIN */}
              <Route
                path="dashboard"
                element={<ProtectedRoute element={OrganisationDashboard} />}
              />
              <Route path="call-flows" element={<ProtectedRoute element={CallFlowIndexPage} />} />
              <Route path="call-flow/:id" element={<ProtectedRoute element={TestFlow} />} />

              {/* TENANT ADMIN */}
              <Route path="voice-library" element={<ProtectedRoute element={VoiceLibrary} />} />
              <Route
                path="agent-availability"
                element={<ProtectedRoute element={AgentAvailability} />}
              />
              <Route
                path="agent-availability/agent-time-slot"
                element={<ProtectedRoute element={AgentTimeSlot} />}
              />
              <Route
                path="agent-availability/edit-agent-time-slot/:id"
                element={<ProtectedRoute element={EditAgentTimeSlot} />}
              />
              <Route path="caller-list" element={<ProtectedRoute element={CallerListPage} />} />
              <Route path="call-back-list" element={<CallBackList />} />
              <Route path="api-library" element={<ApiLibrary />} />
              <Route
                path="sub-and-billing/subscription"
                element={<ProtectedRoute element={SubscriptionAndBilling} />}
              />

              {/* NOT CONNECTED */}
              <Route
                path="account-information"
                element={<ProtectedRoute element={AccountInformations} />}
              />
              <Route
                path="account-information/company-profile"
                element={<ProtectedRoute element={CompanyProfile} />}
              />
              <Route
                path="account-information/integration"
                element={<ProtectedRoute element={Integration} />}
              />
              <Route
                path="account-information/documents"
                element={<ProtectedRoute element={Documents} />}
              />
              <Route
                path="account-information/notification-preference"
                element={<ProtectedRoute element={NotificationPreference} />}
              />
              <Route
                path="account-information/account-security"
                element={<ProtectedRoute element={AccountSecurity} />}
              />
              <Route
                path="account-information/edit-profile"
                element={<ProtectedRoute element={EditProfile} />}
              />
              <Route
                path="account-information/edit-company-profile"
                element={<ProtectedRoute element={EditCompanyProfile} />}
              />
              <Route
                path="account-information/comm-kyc-documents"
                element={<ProtectedRoute element={CommKycDocument} />}
              />

              {/* NOT CONNECTED */}
              <Route path="sms-settings" element={<ProtectedRoute element={SMSSettings} />} />
              <Route path="sms-settings/sms-dlt" element={<ProtectedRoute element={SMSDLT} />} />
              <Route
                path="sms-settings/sms-sender-id"
                element={<ProtectedRoute element={SMSSenderId} />}
              />
              <Route
                path="sms-settings/sms-template"
                element={<ProtectedRoute element={SMSTemplate} />}
              />
            </Route>

            <Route path="*" element={<PageNotFound />} />

            {/* NOT USING  */}
            <Route path="/login-methods">
              <Route
                path="comm-voice"
                element={
                  getToken() ? (
                    <Navigate to="/landing-page" />
                  ) : (
                    <ProtectedRouteRegistration element={SignupMethodsCommVoice} />
                  )
                }
              />
              <Route
                path="comm-chat/verify-email/:id/:organizationId"
                element={<ProtectedRouteRegistration element={CommChatEmailVerification} />}
              />
              <Route
                path="comm-chat/signup-success"
                element={<ProtectedRouteRegistration element={CommChatEmailSuccess} />}
              />
              ;
              <Route path="comm-chat/sign-in-with-2fa" element={<SigninMethodsCommChat />} />
              ;
              <Route path="comm-chat/sign-in-without-2fa" element={<SigninWithoutMethods />} />
              ;
              <Route path="comm-chat/free-trial" element={<FreeTrial />} />;
            </Route>
            <Route path="/registration/:interestedModule">
              <Route path="" element={<Registration />} />
              <Route path="verify-user-email/:id/:organizationId" element={<VerifyUserEmail />} />
            </Route>
            <Route path="/signin">
              <Route
                path=""
                element={getToken() ? <Navigate to="/landing-page" /> : <SignInDashboard />}
              />
              <Route
                path="Signin-with-different-account"
                element={
                  getToken() ? <Navigate to="/landing-page" /> : <SignInWithDifferentAccount />
                }
              />
              <Route
                path="verify-user"
                element={getToken() ? <Navigate to="/landing-page" /> : <VerifyUser />}
              />
              <Route
                path="sign-in-with-secure-login-link"
                element={
                  getToken() ? <Navigate to="/landing-page" /> : <SignInWithSecureLoginLink />
                }
              />
            </Route>
            <Route path="/v1/auth/secure-login-link">
              <Route path="authenticate/:email" element={<SecureLoginRedirection />} />
            </Route>
            <Route path="/login-policy">
              <Route path="" element={<PublicLoginPolicy />} />
            </Route>
            <Route path="/admin-centre/settings">
              <Route path="accounts" element={<ProtectedRoute element={Accounts} />} />
            </Route>
            <Route path="/settings">
              <Route
                path="plans-billing/subscription"
                element={<ProtectedRoute element={SubscriptionPlans} />}
              />
              <Route
                path="plans-billing/subscription/payment-modes"
                element={<ProtectedRoute element={PaymentModes} />}
              />
            </Route>
            <Route path="/chat-widget">
              <Route path="" element={<ProtectedRoute element={ChatWidget} />} />
              <Route path="new-widget" element={<ProtectedRoute element={NewChatWidget} />} />
              <Route
                path="chat-widget-configuration/:id"
                element={<ProtectedRoute element={ChatWidgetConfigurationPage} />}
              />
            </Route>
            <Route path="/support-widget">
              <Route path="" element={<ProtectedRoute element={SupportWidget} />} />
              <Route path="new-widgets" element={<ProtectedRoute element={NewSupportWidget} />} />
              <Route
                path="configure-widget"
                element={<ProtectedRoute element={ConfigureWidget} />}
              />
            </Route>
            <Route path="/team-inbox">
              <Route path="" element={<ProtectedRoute element={TeamInbox} />} />
            </Route>
          </Routes>
        </QueryClientProvider>
      </div>
    </Suspense>
  );
}

export default App;

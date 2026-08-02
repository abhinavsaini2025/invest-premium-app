import { Routes, Route, Navigate } from 'react-router-dom'
import SplashScreen from '../pages/auth/SplashScreen.jsx'
import WelcomeScreen from '../pages/auth/WelcomeScreen.jsx'
import Login from '../pages/auth/Login.jsx'
import LoginWithPassword from '../pages/auth/LoginWithPassword.jsx'
import Register from '../pages/auth/Register.jsx'
import OTPVerification from '../pages/auth/OTPVerification.jsx'
import CreatePassword from '../pages/auth/CreatePassword.jsx'
import ForgotPassword from '../pages/auth/ForgotPassword.jsx'
import ResetSuccess from '../pages/auth/ResetSuccess.jsx'
import HomeDashboard from '../pages/investment/HomeDashboard.jsx'
import InvestmentPlans from '../pages/investment/InvestmentPlans.jsx'
import GoldPlanDetails from '../pages/investment/GoldPlanDetails.jsx'
import ConfirmInvestment from '../pages/investment/ConfirmInvestment.jsx'
import InvestmentSuccess from '../pages/investment/InvestmentSuccess.jsx'
import ActiveInvestments from '../pages/investment/ActiveInvestments.jsx'
import WalletOverview from '../pages/wallet/WalletOverview.jsx'
import RechargeWallet from '../pages/wallet/RechargeWallet.jsx'
import PaymentSuccess from '../pages/wallet/PaymentSuccess.jsx'
import TransactionDetails from '../pages/wallet/TransactionDetails.jsx'
import TransactionHistory from '../pages/wallet/TransactionHistory.jsx'
import WithdrawMoney from '../pages/wallet/WithdrawMoney.jsx'
import WithdrawalSuccess from '../pages/wallet/WithdrawalSuccess.jsx'
import WithdrawalStatus from '../pages/wallet/WithdrawalStatus.jsx'
import ReferralDashboard from '../pages/referral/ReferralDashboard.jsx'
import ReferralHistory from '../pages/referral/ReferralHistory.jsx'
import Notifications from '../pages/notifications/Notifications.jsx'
import NotificationSettings from '../pages/notifications/NotificationSettings.jsx'
import UserProfile from '../pages/profile/UserProfile.jsx'
import EditProfile from '../pages/profile/EditProfile.jsx'
import ChangePassword from '../pages/profile/ChangePassword.jsx'
import BankUPIDetails from '../pages/profile/BankUPIDetails.jsx'
import AddBankAccount from '../pages/profile/AddBankAccount.jsx'
import AddUPIID from '../pages/profile/AddUPIID.jsx'
import HelpCenter from '../pages/support/HelpCenter.jsx'
import AIChatAssistant from '../pages/support/AIChatAssistant.jsx'
import SupportTickets from '../pages/support/SupportTickets.jsx'
import CreateTicket from '../pages/support/CreateTicket.jsx'
import TicketConversationHistory from '../pages/support/TicketConversationHistory.jsx'
import InsufficientBalance from '../pages/general/InsufficientBalance.jsx'
import TermsOfService from '../pages/general/TermsOfService.jsx'
import PrivacyPolicy from '../pages/general/PrivacyPolicy.jsx'
import AboutApp from '../pages/general/AboutApp.jsx'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/welcome" element={<WelcomeScreen />} />
      <Route path="/login" element={<Login />} />
      <Route path="/login/password" element={<LoginWithPassword />} />
      <Route path="/register" element={<Register />} />
      <Route path="/otp" element={<OTPVerification />} />
      <Route path="/create-password" element={<CreatePassword />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-success" element={<ResetSuccess />} />
      <Route path="/dashboard" element={<HomeDashboard />} />
      <Route path="/invest/plans" element={<InvestmentPlans />} />
      <Route path="/invest/plans/gold" element={<GoldPlanDetails />} />
      <Route path="/invest/confirm" element={<ConfirmInvestment />} />
      <Route path="/invest/success" element={<InvestmentSuccess />} />
      <Route path="/invest/active" element={<ActiveInvestments />} />
      <Route path="/wallet" element={<WalletOverview />} />
      <Route path="/wallet/recharge" element={<RechargeWallet />} />
      <Route path="/wallet/success" element={<PaymentSuccess />} />
      <Route path="/wallet/transactions/1" element={<TransactionDetails />} />
      <Route path="/wallet/history" element={<TransactionHistory />} />
      <Route path="/wallet/withdraw" element={<WithdrawMoney />} />
      <Route path="/wallet/withdraw/success" element={<WithdrawalSuccess />} />
      <Route path="/wallet/withdraw/status" element={<WithdrawalStatus />} />
      <Route path="/referral" element={<ReferralDashboard />} />
      <Route path="/referral/history" element={<ReferralHistory />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/notifications/settings" element={<NotificationSettings />} />
      <Route path="/profile" element={<UserProfile />} />
      <Route path="/profile/edit" element={<EditProfile />} />
      <Route path="/profile/change-password" element={<ChangePassword />} />
      <Route path="/profile/bank-details" element={<BankUPIDetails />} />
      <Route path="/profile/bank-details/add-bank" element={<AddBankAccount />} />
      <Route path="/profile/bank-details/add-upi" element={<AddUPIID />} />
      <Route path="/support" element={<HelpCenter />} />
      <Route path="/support/assistant" element={<AIChatAssistant />} />
      <Route path="/support/tickets" element={<SupportTickets />} />
      <Route path="/support/tickets/create" element={<CreateTicket />} />
      <Route path="/support/tickets/1" element={<TicketConversationHistory />} />
      <Route path="/general/insufficient-balance" element={<InsufficientBalance />} />
      <Route path="/general/terms" element={<TermsOfService />} />
      <Route path="/general/privacy" element={<PrivacyPolicy />} />
      <Route path="/general/about" element={<AboutApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter

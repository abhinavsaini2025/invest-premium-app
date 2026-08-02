import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layout/AuthLayout.jsx'
import OTPInput from '../../components/form/OTPInput.jsx'
import PrimaryButton from '../../components/buttons/PrimaryButton.jsx'
import routes from '../../constants/routes.js'

const OTPVerification = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout
      title="Verify Mobile"
      subtitle="We&apos;ve sent a code to +1 •••• 90"
      backTo={routes.login}
    >
      <div className="rounded-[32px] border border-card-border bg-slate-50 p-6 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-100 text-blue-700 shadow-sm">
          🔐
        </div>
        <h2 className="text-xl font-semibold text-primary-text">Verify Mobile</h2>
        <p className="mt-2 text-sm text-secondary-text">We&apos;ve sent a code to +1 •••• 90</p>
        <form onSubmit={(event) => { event.preventDefault(); navigate(routes.createPassword) }} className="mt-6 space-y-5">
          <OTPInput label="Verification code" className="justify-center" />
          <PrimaryButton type="submit" className="w-full">Verify</PrimaryButton>
        </form>
        <p className="mt-4 text-sm text-secondary-text">Didn&apos;t receive the code? <span className="font-semibold text-primary">00:57</span></p>
        <button type="button" className="mt-2 text-sm font-semibold text-primary">Resend Code</button>
      </div>
      <div className="mt-6 flex items-center justify-center">
        <div className="h-16 w-16 rounded-[28px] border border-card-border bg-slate-50 shadow-sm"></div>
      </div>
    </AuthLayout>
  )
}

export default OTPVerification

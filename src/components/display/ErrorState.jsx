const ErrorState = ({ title, message }) => (
  <div className="rounded-[28px] border border-danger bg-danger/10 p-10 text-center text-danger">
    <p className="text-lg font-semibold">{title}</p>
    <p className="mt-3 text-sm">{message}</p>
  </div>
)

export default ErrorState

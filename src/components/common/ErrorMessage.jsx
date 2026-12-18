export default function ErrorMessage({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="mx-auto my-24 max-w-md rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center" role="alert">
      <p className="text-red-600 dark:text-red-400">{message}</p>
    </div>
  )
}

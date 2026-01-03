export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="spinner mx-auto mb-4" style={{ width: '40px', height: '40px' }} />
        <p className="text-gray-500">Loading...</p>
      </div>
    </div>
  )
}


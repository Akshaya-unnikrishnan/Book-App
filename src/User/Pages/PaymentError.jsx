// import React from 'react'

// function PaymentError() {
//   return (
//     <div>
//       Payment failed
//     </div>
//   )
// }

// export default PaymentError
import React from 'react'
import { FaTimesCircle, FaHome, FaRedo } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function PaymentError() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-5">

      <div className="bg-white shadow-lg rounded-lg p-10 text-center max-w-md w-full">

        <div className="flex justify-center mb-5">
          <FaTimesCircle className="text-red-600 text-7xl" />
        </div>

        <h1 className="text-3xl font-bold text-red-700 mb-3">
          Payment Failed!
        </h1>

        <p className="text-gray-600 mb-5">
          Unfortunately, your payment could not be processed. Please try again.
        </p>

        <div className="bg-red-50 border border-red-200 rounded p-4 mb-7">
          <p className="text-red-700 font-semibold">
            Your payment was unsuccessful.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Don't worry! You can try placing your order again.
          </p>
        </div>

        <div className="flex justify-center gap-3 flex-wrap">

          {/* <button
            onClick={() => navigate(-1)}
            className="bg-green-900 text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-green-800"
          >
            <FaRedo /> Try Again
          </button> */}

          <button
            onClick={() => navigate('/')}
            className="bg-blue-900 text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-blue-800"
          >
            <FaHome /> Home
          </button>

        </div>

      </div>

    </div>
  )
}

export default PaymentError
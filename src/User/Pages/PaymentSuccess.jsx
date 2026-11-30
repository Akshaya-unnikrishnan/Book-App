// import React from 'react'

// function PaymentSuccess() {
//   return (
//     <div>
//       payment success
//     </div>
//   )
// }

// export default PaymentSuccess
import React from 'react'
import { FaCheckCircle, FaHome, FaBookOpen } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function PaymentSuccess() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-5">

      <div className="bg-white shadow-lg rounded-lg p-10 text-center max-w-md w-full">

        <div className="flex justify-center mb-5">
          <FaCheckCircle className="text-green-600 text-7xl" />
        </div>

        <h1 className="text-3xl font-bold text-green-700 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-5">
          Thank you for your purchase. Your payment has been completed successfully.
        </p>

        <div className="bg-green-50 border border-green-200 rounded p-4 mb-7">
          <p className="text-green-700 font-semibold">
            Your order has been placed successfully.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Happy reading!
          </p>
        </div>

        <div className="flex justify-center gap-3 flex-wrap">

          <button
            onClick={() => navigate('/')}
            className="bg-blue-900 text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-blue-800"
          >
            <FaHome /> Home
          </button>

          <button
            onClick={() => navigate('/all-books')}
            className="bg-green-900 text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-green-800"
          >
            <FaBookOpen /> Explore Books
          </button>

        </div>

      </div>

    </div>
  )
}

export default PaymentSuccess
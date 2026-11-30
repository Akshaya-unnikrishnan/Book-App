// import React from 'react'
// import AdminHeader from '../Components/AdminHeader'
// import Adminsidebar from '../Components/Adminsidebar'
// import { FaBook, FaUsers } from 'react-icons/fa'
// import { MdGroup } from 'react-icons/md'
// import {BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend} from 'recharts'

// function AdminDashboard() {
//   return (
//     <div>
//       <AdminHeader/>
//       <div className="md:grid grid-cols-5 gap-2">
//         <div className="col-span-1">
//           <Adminsidebar/>
//         </div>
//         <div className="col-span-4 p-10">
//           {/* grid card */}
//           <div className="md:grid grid-cols-3">
//             {/* card 1 */}
//             <div className="md:px-5 my-5 md:my-0 ">
//               <div className="bg-orange-100 px-4 py-8 flex-justify-center items-center text-5xl rounded">
//                 <FaBook/>
//                 <div className="text-center ms-10 md:ms-5">
//                   <h3 className='text-lg'>Books</h3>
//                   <h3 className='text-2xl'>100+</h3>
//                 </div>
//               </div>
//             </div>
//             {/* card 2 */}
//             <div className="md:px-5 my-5 md:my-0 ">
//               <div className="bg-red-100 px-4 py-8 flex-justify-center items-center text-5xl rounded">
//                 <FaUsers/>
//                 <div className="text-center ms-10 md:ms-5">
//                   <h3 className='text-lg'>Users</h3>
//                   <h3 className='text-2xl'>100+</h3>
//                 </div>
//               </div>
//             </div>
//             {/* card 3 */}
//             <div className="md:px-5 my-5 md:my-0 ">
//               <div className="bg-red-100 px-4 py-8 flex-justify-center items-center text-5xl rounded">
//                 <MdGroup/>
//                 <div className="text-center ms-10 md:ms-5">
//                   <h3 className='text-lg'>Employees</h3>
//                   <h3 className='text-2xl'>100+</h3>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//     </div>
//   )
// }

// export default AdminDashboard
import React from 'react'
import AdminHeader from '../Components/AdminHeader'
import Adminsidebar from '../Components/Adminsidebar'
import { FaBook, FaUser } from "react-icons/fa"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts'

function AdminDashboard() {
  // Bar chart data
  const data = [
    { name: 'Page A', uv: 4000, pv: 2400 },
    { name: 'Page B', uv: 3000, pv: 1398 },
    { name: 'Page C', uv: 2000, pv: 9800 },
    { name: 'Page D', uv: 2780, pv: 3908 },
    { name: 'Page E', uv: 1890, pv: 4800 },
    { name: 'Page F', uv: 2390, pv: 3800 },
    { name: 'Page G', uv: 3490, pv: 4300 },
  ]

  // Pie chart data
  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ]

  const COLORS = ['#f97316', '#ef4444', '#fbbf24', '#fb923c']

  return (
    <div>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">
        {/* Sidebar */}
        <div className="col-span-1">
          <Adminsidebar />
        </div>

        {/* Dashboard Content */}
        <div className="col-span-4 p-5 md:p-10">

          {/* Cards */}
          <div className="md:grid grid-cols-3 gap-5">

            {/* Books Card */}
            <div className="my-5 md:my-0">
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaBook />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Books</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

            {/* Users Card */}
            <div className="my-5 md:my-0">
              <div className="bg-red-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaUser />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Users</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

            {/* Employees Card */}
            <div className="my-5 md:my-0">
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaBook />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Employees</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

          </div>

          {/* Charts */}
          <div className="md:grid grid-cols-2 gap-5 mt-10">

            {/* Bar Chart */}
            <div className="bg-white shadow-md rounded p-5 my-5 md:my-0">
              <h2 className="text-xl font-semibold mb-4">Bar Chart</h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="uv" fill="#f97316" />
                  <Bar dataKey="pv" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white shadow-md rounded p-5 my-5 md:my-0">
              <h2 className="text-xl font-semibold mb-4">Pie Chart</h2>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data01}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                  >
                    {data01.map((item, index) => (
                      <Cell key={item.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
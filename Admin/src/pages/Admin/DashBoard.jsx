import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { assets } from '../../assets/assets'

const DashBoard = () => {
  const { dashBoardInfo, fetchDashBoardInfo, aToken, appointmentCancel } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      fetchDashBoardInfo();
    }
  }, [aToken])

  if (!dashBoardInfo) return null;

  const {
    doctors = 0, patients = 0, appointments = 0, latestAppointments = [],
    totalRevenue = 0, completedCount = 0, cancelledCount = 0,
    pendingCount = 0, acceptedCount = 0, paidCount = 0,
    todayAppointments = 0, specialityDistribution = []
  } = dashBoardInfo;

  const getStatusInfo = (item) => {
    if (item.cancelled) return { label: 'Cancelled', cls: 'text-red-500 bg-red-50 border-red-200' };
    if (item.isCompleted) return { label: 'Completed', cls: 'text-green-600 bg-green-50 border-green-200' };
    if (item.isAccepted && item.payment) return { label: 'Paid', cls: 'text-indigo-600 bg-indigo-50 border-indigo-200' };
    if (item.isAccepted) return { label: 'Accepted', cls: 'text-green-600 bg-green-50 border-green-200' };
    return { label: 'Pending', cls: 'text-amber-600 bg-amber-50 border-amber-200' };
  };

  return (
    <div className='m-5'>
      {/* Page Title */}
      <div className='mb-6'>
        <p className='text-[#5f6FFF] font-semibold text-xs tracking-widest uppercase mb-1'>Overview</p>
        <h1 className='font-extrabold text-2xl sm:text-3xl text-gray-800'>Admin Dashboard</h1>
      </div>

      {/* Primary Stat Cards */}
      <div className='flex flex-wrap gap-4 mb-6'>
        {/* Doctors */}
        <div className='flex items-center gap-4 p-5 min-w-[200px] flex-1 bg-white shadow-md rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all cursor-default'>
          <img src={assets.doctor_icon} alt="doctors" className='w-14' />
          <div>
            <p className='font-extrabold text-3xl text-gray-800'>{doctors}</p>
            <p className='text-gray-400 font-semibold text-sm'>Doctors</p>
          </div>
        </div>
        {/* Patients */}
        <div className='flex items-center gap-4 p-5 min-w-[200px] flex-1 bg-white shadow-md rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all cursor-default'>
          <img src={assets.patients_icon} alt="patients" className='w-14' />
          <div>
            <p className='font-extrabold text-3xl text-gray-800'>{patients}</p>
            <p className='text-gray-400 font-semibold text-sm'>Patients</p>
          </div>
        </div>
        {/* Appointments */}
        <div className='flex items-center gap-4 p-5 min-w-[200px] flex-1 bg-white shadow-md rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all cursor-default'>
          <img src={assets.appointments_icon} alt="appointments" className='w-14' />
          <div>
            <p className='font-extrabold text-3xl text-gray-800'>{appointments}</p>
            <p className='text-gray-400 font-semibold text-sm'>Appointments</p>
          </div>
        </div>
        {/* Revenue */}
        <div className='flex items-center gap-4 p-5 min-w-[200px] flex-1 bg-white shadow-md rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all cursor-default'>
          <img src={assets.earning_icon} alt="revenue" className='w-14' />
          <div>
            <p className='font-extrabold text-3xl text-gray-800'>₹{totalRevenue.toLocaleString()}</p>
            <p className='text-gray-400 font-semibold text-sm'>Revenue</p>
          </div>
        </div>
      </div>

      {/* Mini Stats Row */}
      <div className='flex flex-wrap gap-3 mb-8'>
        <div className='flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>📅</span>
          <div>
            <p className='font-extrabold text-xl text-blue-600'>{todayAppointments}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Today</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>✅</span>
          <div>
            <p className='font-extrabold text-xl text-green-600'>{completedCount}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Completed</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>⏳</span>
          <div>
            <p className='font-extrabold text-xl text-amber-600'>{pendingCount}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Pending</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-cyan-50 border border-cyan-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>🤝</span>
          <div>
            <p className='font-extrabold text-xl text-cyan-600'>{acceptedCount}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Accepted</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>❌</span>
          <div>
            <p className='font-extrabold text-xl text-red-500'>{cancelledCount}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Cancelled</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 min-w-[120px]'>
          <span className='text-xl'>💳</span>
          <div>
            <p className='font-extrabold text-xl text-purple-600'>{paidCount}</p>
            <p className='text-[10px] font-semibold text-gray-400 uppercase'>Paid</p>
          </div>
        </div>
      </div>

      {/* Bottom Sections */}
      <div className='flex flex-wrap gap-6'>
        {/* Latest Appointments */}
        <div className='flex-[2] min-w-[350px] bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden'>
          <div className='flex gap-3 items-center px-6 py-4 border-b border-gray-100'>
            <img src={assets.list_icon} alt="list" />
            <div>
              <p className='font-bold text-sm text-gray-800'>Latest Appointments</p>
              <p className='text-xs text-gray-400'>Most recent bookings</p>
            </div>
          </div>
          <div>
            {latestAppointments.map((item, index) => {
              const status = getStatusInfo(item);
              return (
                <div key={index} className='flex items-center gap-3 px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors'>
                  <img src={item.docData.image} alt="doctor" className='w-10 h-10 rounded-xl object-cover border-2 border-gray-100' />
                  <div className='flex-1'>
                    <p className='font-bold text-sm text-gray-800'>{item.docData.name}</p>
                    <p className='text-xs text-gray-400'>{item.slotDate} • {item.slotTime}</p>
                  </div>
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-lg border ${status.cls}`}>
                    {status.label}
                  </span>
                  {!item.cancelled && !item.isCompleted && (
                    <img
                      src={assets.cancel_icon}
                      alt="cancel"
                      className='w-7 cursor-pointer opacity-50 hover:opacity-100 transition-opacity'
                      onClick={() => appointmentCancel(item._id)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Speciality Distribution */}
        {specialityDistribution.length > 0 && (
          <div className='flex-1 min-w-[220px] bg-white rounded-2xl border border-gray-100 shadow-md p-6'>
            <div className='flex gap-3 items-center mb-5'>
              <span className='text-2xl'>🏥</span>
              <div>
                <p className='font-bold text-sm text-gray-800'>Specialities</p>
                <p className='text-xs text-gray-400'>Doctor distribution</p>
              </div>
            </div>
            <div className='space-y-3'>
              {specialityDistribution.map((item, i) => {
                const pct = doctors > 0 ? Math.round((item.count / doctors) * 100) : 0;
                const colors = ['bg-blue-500', 'bg-purple-500', 'bg-cyan-500', 'bg-green-500', 'bg-amber-500', 'bg-red-500', 'bg-pink-500'];
                const textColors = ['text-blue-600', 'text-purple-600', 'text-cyan-600', 'text-green-600', 'text-amber-600', 'text-red-600', 'text-pink-600'];
                return (
                  <div key={i}>
                    <div className='flex justify-between mb-1'>
                      <span className='text-xs font-semibold text-gray-500'>{item.name}</span>
                      <span className={`text-xs font-bold ${textColors[i % textColors.length]}`}>{item.count}</span>
                    </div>
                    <div className='bg-gray-100 rounded-full h-2 overflow-hidden'>
                      <div
                        className={`h-full rounded-full ${colors[i % colors.length]} transition-all duration-500`}
                        style={{ width: `${Math.max(pct, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashBoard
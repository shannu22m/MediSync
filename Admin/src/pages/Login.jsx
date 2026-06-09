import React, { useContext, useState } from 'react'
import axios from 'axios'
import { AdminContext } from '../context/AdminContext';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';

const Login = () => {
    const { backendUrl, setAToken } = useContext(AdminContext);
    const { setDToken } = useContext(DoctorContext)
    const [currState, setCurrState] = useState("Admin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (currState === "Admin") {
                const response = await axios.post(`${backendUrl}/api/admin/admin-login`, { email, password });
                if (response.data.success) {
                    setEmail("");
                    setPassword("");
                    setAToken(response.data.token)
                    localStorage.setItem('aToken', response.data.token)
                } else {
                    toast.error(response.data.message);
                }
            } else {
                const response = await axios.post(`${backendUrl}/api/doctor/login`, { email, password });
                if (response.data.success) {
                    setEmail("");
                    setPassword("");
                    setDToken(response.data.token)
                    localStorage.setItem('dtoken', response.data.token)
                } else {
                    toast.error(response.data.message);
                }
            }
        } catch (err) {
            console.log(err);
            toast.error("Internal server error. Please check connection.");
        } finally {
            setLoading(false);
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50/50 relative overflow-hidden'>
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#5f6FFF] opacity-20 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#7c3aed] opacity-20 blur-3xl rounded-full pointer-events-none"></div>

      <div className='relative z-10 bg-white/80 backdrop-blur-xl border border-white p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl w-[90%] sm:w-[400px]'>
          <div className="text-center mb-8">
            <h2 className='font-extrabold text-3xl text-gray-800 mb-2'>
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#5f6FFF] to-[#7c3aed]'>{currState}</span> Panel
            </h2>
            <p className="text-sm font-medium text-gray-500">Sign in to manage your practice</p>
          </div>

          <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder={currState === 'Admin' ? 'admin@prescripto.com' : 'doctor@example.com'}
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-800 text-sm focus:bg-white focus:border-[#5f6FFF] focus:ring-4 focus:ring-[#5f6FFF]/10 transition-all outline-none' 
                  onChange={(e) => { setEmail(e.target.value) }} 
                  value={email} 
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                <input 
                  type="password" 
                  placeholder='••••••••' 
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-800 text-sm focus:bg-white focus:border-[#5f6FFF] focus:ring-4 focus:ring-[#5f6FFF]/10 transition-all outline-none' 
                  onChange={(e) => { setPassword(e.target.value) }} 
                  value={password} 
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className='w-full mt-2 bg-gradient-to-r from-[#5f6FFF] to-[#7c3aed] text-white font-bold py-3.5 rounded-xl shadow-[0_4px_14px_rgba(95,111,255,0.4)] hover:shadow-[0_6px_20px_rgba(95,111,255,0.6)] hover:-translate-y-[1px] disabled:opacity-70 transition-all cursor-pointer'
              >
                {loading ? "Signing in..." : "Login Securely"}
              </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            {currState === "Admin" ? (
              <p className='text-sm font-medium text-gray-600'>
                Are you a doctor?{' '}
                <button onClick={() => { setCurrState("Doctor"); setEmail(""); setPassword(""); }} className='font-bold text-[#5f6FFF] hover:text-[#7c3aed] transition-colors cursor-pointer'>
                  Login here
                </button>
              </p>
            ) : (
              <p className='text-sm font-medium text-gray-600'>
                Are you an admin?{' '}
                <button onClick={() => { setCurrState("Admin"); setEmail(""); setPassword(""); }} className='font-bold text-[#5f6FFF] hover:text-[#7c3aed] transition-colors cursor-pointer'>
                  Login here
                </button>
              </p>
            )}
          </div>
      </div>
    </div>
  )
}

export default Login
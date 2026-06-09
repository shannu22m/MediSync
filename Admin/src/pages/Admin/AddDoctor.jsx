import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { specialityData } from '../../../../Frontend/src/assets/assets'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddDoctor = () => {
  const { aToken, backendUrl } = useContext(AdminContext)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [about, setAbout] = useState('');
  const [fees, setFees] = useState('');
  const [degree, setDegree] = useState('');
  const [speciality, setspeciality] = useState('General physician');
  const [experience, setExperience] = useState('1 Year');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [image, setImage] = useState(false);
  const [address, setAddress] = useState({
    "line1": '', "line2": ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const geocodeAddress = async (fullAddress) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullAddress)}`);
      const data = await response.json();
      if (data && data.length > 0) {
        return { lat: data[0].lat, lng: data[0].lon };
      }
    } catch (err) {
      console.error("Geocoding failed", err);
    }
    return { lat: null, lng: null };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let lat = null;
      let lng = null;
      
      // Auto-geocode the address so that the doctor appears in "Nearby Doctors" searches
      if (city || state) {
        toast.info("Finding location coordinates...", { autoClose: 1500 });
        const searchQuery = `${address.line1}, ${city}, ${state}`;
        let coords = await geocodeAddress(searchQuery);
        if (!coords.lat) {
            coords = await geocodeAddress(`${city}, ${state}`);
        }
        lat = coords.lat;
        lng = coords.lng;
        if (!lat) {
          toast.warn("Could not find exact map coordinates, but will save doctor anyway.");
        }
      }

      const fd = new FormData();
      fd.append('name', name);
      fd.append('email', email);
      fd.append('password', password);
      fd.append('image', image);
      fd.append("address", JSON.stringify(address));
      fd.append('experience', experience);
      fd.append('speciality', speciality);
      fd.append('degree', degree);
      fd.append('fees', fees);
      fd.append('about', about);
      fd.append('phone', phone);
      fd.append('city', city);
      fd.append('state', state);
      fd.append('pincode', pincode);
      if (lat) fd.append('lat', lat);
      if (lng) fd.append('lng', lng);

      const response = await axios.post(`${backendUrl}/api/admin/add-doctor`, fd, { headers: { aToken } })
      if (response.data.success) {
        setName('');
        setImage(false);
        setAddress({ "line1": '', "line2": '' });
        setPassword('');
        setExperience('1 year');
        setDegree('');
        setAbout('');
        setspeciality('General physician');
        setEmail('');
        setFees('');
        setPhone('');
        setCity('');
        setState('');
        setPincode('');
        toast.success("Doctor Added Successfully");
      } else {
        throw new Error(response.data.message || "Can't add doctor");
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message || "Something went wrong")
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className='p-6 shadow-md w-full lg:w-[85%] rounded-sm max-h-[90vh] overflow-y-scroll bg-white'>
      <h1 className="text-2xl font-bold text-gray-700 mb-6 border-b pb-3">Register New Doctor</h1>
      <form onSubmit={handleSubmit}>
        <div className='flex gap-2 mb-8 items-center bg-gray-50 p-4 border rounded-md'>
          <label htmlFor="image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="upload image" className='w-20 cursor-pointer object-cover rounded-full h-20 border-2 border-dashed border-gray-300' />
          </label>
          <input id="image" type="file" accept='image/*' hidden onChange={(e) => { setImage(e.target.files[0]) }} required={!image} />
          <div>
            <p className="font-semibold text-gray-700">Profile Picture</p>
            <p className="text-sm text-gray-500">Upload a professional photo.</p>
          </div>
        </div>
        
        <div className='add-doctor'>
          <h3 className="text-lg font-semibold text-[#5f6FFF] mb-3">Basic Info</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 my-4 mb-8'>
            <div className='flex flex-col gap-1'>
              <label htmlFor="name" className="text-sm text-gray-600 font-medium">Doctor Name</label>
              <input type="text" placeholder='Dr. Smith' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setName(e.target.value) }} value={name} required />
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="email" className="text-sm text-gray-600 font-medium">Email Address</label>
              <input type="email" placeholder='doctor@example.com' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setEmail(e.target.value) }} value={email} required />
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="password" className="text-sm text-gray-600 font-medium">Set Password</label>
              <input type="password" placeholder='Min. 8 characters' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setPassword(e.target.value) }} value={password} required minLength="8" />
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="phone" className="text-sm text-gray-600 font-medium">Phone Number</label>
              <input type="text" placeholder='(123) 456-7890' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setPhone(e.target.value) }} value={phone} required />
            </div>
          </div>

          <h3 className="text-lg font-semibold text-[#5f6FFF] mb-3">Professional Info</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 my-4 mb-8'>
            <div className='flex flex-col gap-1'>
              <label htmlFor="speciality" className="text-sm text-gray-600 font-medium">Speciality</label>
              <select name="speciality" className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF] bg-white' onChange={(e) => { setspeciality(e.target.value) }} value={speciality} required>
                {
                  specialityData.map((item, index) => (
                    <option key={index} value={item.speciality}>{item.speciality}</option>
                  ))
                }
              </select>
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="degree" className="text-sm text-gray-600 font-medium">Education Degree</label>
              <input type="text" placeholder='MBBS, MD, FAAD...' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setDegree(e.target.value) }} value={degree} required />
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="experience" className="text-sm text-gray-600 font-medium">Experience</label>
              <select name="experience" className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF] bg-white' onChange={(e) => { setExperience(e.target.value) }} value={experience} required>
                {[...Array(20).keys()].map(i => (
                  <option key={i+1} value={`${i+1} Year${i===0?'':'s'}`}>{i+1} Year{i===0?'':'s'}</option>
                ))}
              </select>
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="fees" className="text-sm text-gray-600 font-medium">Consultation Fee (₹)</label>
              <input type="number" placeholder='e.g. 500' required className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setFees(e.target.value) }} value={fees} />
            </div>
            <div className='flex flex-col gap-1 md:col-span-2'>
              <label htmlFor="about" className="text-sm text-gray-600 font-medium">About / Bio</label>
              <textarea placeholder='Write a professional bio about the doctor...' rows="4" required className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF] resize-none' onChange={(e) => { setAbout(e.target.value) }} value={about} />
            </div>
          </div>

          <h3 className="text-lg font-semibold text-[#5f6FFF] mb-3">Clinic Location</h3>
          <p className="text-xs text-gray-500 mb-4 bg-blue-50 p-2 rounded border border-blue-100">
            📍 We need an accurate address to plot the doctor on the map for the "Nearby Doctors" feature.
          </p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 my-4 mb-4'>
            <div className='flex flex-col gap-1 md:col-span-2'>
              <label htmlFor="address1" className="text-sm text-gray-600 font-medium">Street Address</label>
              <input type="text" placeholder='123 Medical Center Dr, Suite 200' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setAddress(prev => ({ ...prev, "line1": e.target.value })) }} value={address.line1} required />
            </div>
            <div className='flex flex-col gap-1'>
              <label htmlFor="city" className="text-sm text-gray-600 font-medium">City</label>
              <input type="text" placeholder='San Francisco' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setCity(e.target.value); setAddress(prev => ({...prev, "line2": e.target.value})) }} value={city} required />
            </div>
            <div className='flex gap-4'>
              <div className='flex flex-col gap-1 flex-1'>
                <label htmlFor="state" className="text-sm text-gray-600 font-medium">State / Region</label>
                <input type="text" placeholder='CA' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setState(e.target.value) }} value={state} required />
              </div>
              <div className='flex flex-col gap-1 flex-1'>
                <label htmlFor="pincode" className="text-sm text-gray-600 font-medium">Zip / Postal Code</label>
                <input type="text" placeholder='94114' className='border border-gray-300 w-full rounded-md px-4 py-2 outline-[#5f6FFF]' onChange={(e) => { setPincode(e.target.value) }} value={pincode} required />
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t pt-4 mt-8 flex justify-end">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`rounded-full px-8 py-3 text-white font-medium shadow-md transition-all ${isSubmitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-[#5f6FFF] hover:bg-indigo-600 hover:-translate-y-1'}`}
          >
            {isSubmitting ? 'Registering & Locating...' : 'Register Doctor'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddDoctor
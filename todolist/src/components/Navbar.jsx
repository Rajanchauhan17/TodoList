import React from 'react'
// import tailwindConfig from '../../tailwind.config'

const Navbar = () => {
  return (
    <nav className="flex justify-around bg-slate-900  text-white py-2'">
             
         
             <div className="logo">
            <span className='font-bold text-xl mx-8'>iTask</span>
        </div>
         
          <ul className="flex gap-8 mx-9">
            <li className="cursor-pointer hover:font-bold transition-all">Home</li>
            <li  className="cursor-pointer hover:font-bold transition-all">About</li>
            <li  className="cursor-pointer hover:font-bold transition-all">Contact</li>
            {/* <li  className="cursor-pointer hover:font-bold transition-all">Account</li> */}
        </ul>
    </nav>
  )
}

export default Navbar

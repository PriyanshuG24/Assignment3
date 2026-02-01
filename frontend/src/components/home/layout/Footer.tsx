import React from 'react'

const Footer = () => {
  return (
    <div className='bottom-0 left-0 p-2 right-0 flex flex-col items-center justify-center gap-4 bg-[#e5e0da]'>
        <div className='flex flex-col items-center justify-center gap-4 sm:mt-8'>
            <h1 className='text-lg underline text-center'>Privacy & Cookies Policy   Good Faith Estimate   Website Terms & Conditions   Disclaimer</h1>
            <h1 className='text-lg text-center'>Website Template Credits: <span className='underline'> Go Bloom Creative</span></h1>
        </div>
        <div className='flex flex-col items-center justify-center gap-4 sm:mt-6 mb-2'>
            <h1 className='text-lg text-center'>All Rights Reserved © 2024 Your Business Name Here, LLC.</h1>
        </div>
    </div>
  )
}

export default Footer
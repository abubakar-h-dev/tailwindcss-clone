import React from 'react'
import img1 from './images/constraint-based.png'
import Button from '@mui/material/Button'
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FontDownloadOutlinedIcon from '@mui/icons-material/FontDownloadOutlined';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import img2 from './images/the.png'
import img3 from './images/new.png'
import img4 from './images/cont.png'
const Next = () => {
    return (
        <div className='bg-[#071829] h-[100vh]'>
            <div className='flex flex-col ml-[130px]'>
                <img className='w-[65px] ml-8 mt-24 border-4 border-[#6a79ff] rounded-full' src={img1} />
                <span className='text-[#818cf8] font-semibold ml-[32px] mt-7'>Constraint-based</span>
                <h1 className='text-[36px] text-white font-bold ml-[32px] mt-1'>An API for your design system.</h1>
                <p className='text-[#94a3b8] ml-[31px] mt-1 w-[710px]'>Utility classes help you work within the constraints of a system instead of littering your stylesheets with arbitrary values.
                    They make it easy to be consistent with color choices, spacing, typography, shadows, and everything else that makes up a well-engineered design system.</p>
            </div>
            <Button sx={{
                backgroundColor: '#334155', color: 'white',
                borderRadius: '20px', padding: '8px', margin: '30px',
                fontSize: '13px', fontWeight: 'bold', marginLeft: '155px',
                ":hover": {
                    backgroundColor: '#334155', color: 'white'
                }
            }}>Learn More <NavigateNextIcon sx={{
                fontSize: '20px', color: '#94a3b8'
            }} /></Button>
            <div className='flex p-8 ml-[130px]'>
                <div className='mr-[25px] hove'>
                    <img className='w-[55px] mr-14  ' src={img3} alt="" />
                    <h1 className='text-[#94a3b8] font-semibold'>Sizing</h1>
                </div>
                <div className='mr-[25px]'>
                    <img className='w-[55px] mr-14' src={img2} alt="" />
                    <h1 className='text-[#94a3b8] font-semibold'>Colors</h1>
                </div >
                <div className='mr-[25px]'><FontDownloadOutlinedIcon sx={{
                    fontSize: '55px', color: '#94a3b8', marginRight: '25px'
                }} />
                    <h1 className='-ml-4 text-[#94a3b8] font-semibold'>Typography</h1>
                </div>
                <div className='ml-[25px]'>
                    <img className='w-[55px]  ml-8' src={img4} alt="" />
                    <h1 className='ml-8 text-[#94a3b8] font-semibold'>Shadows</h1>
                </div>
            </div>
        </div>
    )
}

export default Next
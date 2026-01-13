import React from 'react'
import IndeterminateCheckBoxOutlinedIcon from '@mui/icons-material/IndeterminateCheckBoxOutlined';
import SmartDisplayOutlinedIcon from '@mui/icons-material/SmartDisplayOutlined';
import PhotoFilterOutlinedIcon from '@mui/icons-material/PhotoFilterOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import img1 from './images/build.png'
import img7 from './images/images2.jpg'
import Button from '@mui/material/Button';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import Card from '@mui/material/Card';
import { Avatar, CardContent, CardMedia, Typography } from '@mui/material';
const About = () => {
    return (
        <div className='bg-[#071829] h-[150vh]'>
            <div className='ml-[130px]'>
                <img className='w-[65px] border-4 border-[#ec4899] rounded-full' src={img1} alt="" />
                <h1 className='mt-8 text-[#f472b6]'>Build anything</h1>
                <h1 className='mt-3 text-white text-[36px] font-bold'>Build whatever you want, seriously.</h1>
                <p className='mt-2 text-[#94a3b8] max-w-[750px]'>Because Tailwind is so low-level, it never encourages you to design the same site twice. Even with the same color palette and sizing scale, it's easy to build the same component with a completely different look in the next project.</p>
            </div>
            <div className='ml-[125px] mt-8'>
                <Button sx={{
                    color: 'white', backgroundColor: '#334155', borderRadius: '20px',
                    fontSize: '13px', padding: '8px', fontWeight: 'bold'
                }}>Get Started <NavigateNextIcon sx={{
                    fontSize: '20px', color: '#94a3b8'
                }} /></Button>
            </div>
            <div className='flex ml-[122px] mt-8'>
                <div className='mr-[85px]'>
                    <IndeterminateCheckBoxOutlinedIcon sx={{
                        fontSize: '60px', color: '#94a3b8'
                    }} />
                    <h1 className='text-[#94a3b8]'>Simple</h1>
                </div>
                <div className='mr-[85px]'>
                    <SmartDisplayOutlinedIcon sx={{
                        fontSize: '60px', color: '#94a3b8'
                    }} />
                    <h1 className='text-[#94a3b8]'>Playful</h1>
                </div>
                <div className='mr-[85px]'>
                    <PhotoFilterOutlinedIcon sx={{
                        fontSize: '60px', color: '#94a3b8'
                    }} />
                    <h1 className='text-[#94a3b8]'>Elegant</h1>
                </div>
                <div className='ml-[35px]'>
                    <ReceiptLongOutlinedIcon sx={{
                        fontSize: '60px', color: '#94a3b8'
                    }} />
                    <h1 className='text-[#94a3b8]'>Brutalist</h1>
                </div>
            </div>
            <div>
                <Card className='' sx={{ maxWidth: '570px', height: "280px", display: 'flex', marginTop: '90px', marginLeft: '110px' }}>
                    <CardMedia
                        image='https://tailwindcss.com/_next/static/media/classic-utility-jacket.82031370.jpg'
                        sx={{ width: 200, }} />
                    <CardContent>
                        <div className='flex '>
                            <h1 className='text-[18px] font-semibold'>Classic Utility Jacket</h1>
                            <h1 className='absolute right-[900px] opacity-65 font-bold text-[#6b7280]'>$100.00</h1>
                        </div>
                        <h1 className='text-[#374151]'>In stock</h1>
                        <div className='mt-5'>
                            <a href="#" className='bg-black p-[8px] text-white rounded-[5px] '>XS</a>
                            <Button sx={{ color: '#374151' }}>S</Button>
                            <Button sx={{ color: '#374151' }}>M</Button>
                            <Button sx={{ color: '#374151' }}>L</Button>
                            <Button sx={{ color: '#374151' }}>XL</Button>

                        </div>
                        <hr className='w-[400px] mt-4 ' />
                        <Button sx={{
                            backgroundColor: '#111827', color: 'white', ":hover": {
                                backgroundColor: '#111827', color: 'white',
                            }
                        }}>Buy now</Button>
                        <Button variant='outlined' sx={{ color: '#111827', border: '1px solid black', margin: '15px' }}>Add to bag</Button>
                        <h1 className='opacity-80 mt-7'>Free shipping on all continental US orders.</h1>
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}

export default About
import Avatar from '@mui/material/Avatar'
import React from 'react'
import img1 from './images/robben.jpg'
import img2 from './images/imgage1.jpg'
import img3 from './images/images2.jpg'
import img4 from './images/man.jpg'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const Home = () => {
    return (
        <div className='bg-[#071829] h-[175vh]  sec'>
            <div className='absolute top-[1000px] left-[360px]'>
                <h1 className='text-white text-[48px] '>“Best practices” don’t actually work.</h1>
                <div className='max-w-[700px] ml-[50px]'>
                    <span className='text-[#94a3b8] text-[18px]'>I’ve written </span>
                    <span className='text-[#38bdf8] text-[18px] font-bold'>a few thousand words </span>
                    <span className='text-[#94a3b8] text-[18px]'>on why traditional “semantic class names” are the reason CSS is hard to maintain, but the truth is
                        you’re never going to believe me until you actually try it. If you can suppress the urge to retch long enough to give it a chance, I really think you’ll wonder how you ever worked with CSS any other way.</span>
                </div>
                <div className='flex justify-center items-center mt-6'>
                    <Avatar
                        src={img1}
                        sx={{ height: '55px', width: "55px", }}></Avatar>
                    <div className='ml-2'>
                        <h1 className='text-white'>Adam Wathan</h1>
                        <h1 className='text-[#94a3b8]'>Creator of Tailwind CSS</h1>
                    </div>
                </div>
            </div>
            <div className='flex p-4 items-center absolute top-[1400px] ml-[130px] mr-[130px]'>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img1} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px', margin: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img2} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img3} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
            </div>
            <div className='flex p-4 items-centr  absolute top-[1650px] ml-[130px] mr-[130px]'>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img1} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px', margin: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img2} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img3} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
            </div>
            <div className='flex p-4 items-centr  absolute top-[1910px] ml-[130px] mr-[130px]'>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img1} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px', margin: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img2} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ maxWidth: 545, backgroundColor: '#1e293b', color: 'white', padding: '8px' }}>
                    <div className='flex items-center'>
                        <Avatar className='ml-4' src={img3} sx={{ width: '58px', height: '58px' }}></Avatar>
                        <div className='pl-3'>
                            <h1 className='text-white'>Sara Vieira</h1>
                            <h1 className='text-[#94a3b8]'>Sara Vieira</h1>
                        </div>
                    </div>
                    <CardContent>
                        <Typography>I have no design skills and with Tailwind I can actually make good looking websites with ease and it's everything I ever wanted in a CSS framework.</Typography>
                    </CardContent>
                </Card>
            </div>
        </div >
    )
}

export default Home
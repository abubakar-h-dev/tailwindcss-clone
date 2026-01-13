import Avatar from '@mui/material/Avatar'
import Card from '@mui/material/Card'
import React from 'react'
import img1 from './images/robben.jpg'
import { Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';

const Last = () => {
    return (
        <div className='h-[100vh] bg-[#071829] '>
            <div className='flex p-[100px]'>
                <Card sx={{ width: '450px', height: '220px', background: '#1e293b', borderRadius: '15px' }}>
                    <div className='flex items-center m-3'>
                        <Avatar src={img1} sx={{ width: '50px', height: '50px' }}></Avatar>
                        <div>
                            <h1 className='ml-4 text-white font-bold'>Robben & Sara</h1>
                            <h1 className='ml-4 text-white opacity-50'>Siera</h1>
                        </div>
                    </div>
                    <Typography sx={{ color: 'white', margin: '20px' }}>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere sint architecto quia consectetur aperiam. Rem velit, adipisci id nobis perspiciatis provident, saepe, aut modi autem soluta laboriosam eaque dolores voluptate!
                    </Typography>
                </Card>
                <Card sx={{ width: '450px', height: '220px', background: '#1e293b', borderRadius: '15px', marginLeft: '50px' }}>
                    <div className='flex items-center m-3'>
                        <Avatar src={img1} sx={{ width: '50px', height: '50px' }}></Avatar>
                        <div>
                            <h1 className='ml-4 text-white font-bold'>Robben & Sara</h1>
                            <h1 className='ml-4 text-white opacity-50'>Siera</h1>
                        </div>
                    </div>
                    <Typography sx={{ color: 'white', margin: '20px' }}>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere sint architecto quia consectetur aperiam. Rem velit, adipisci id nobis perspiciatis provident, saepe, aut modi autem soluta laboriosam eaque dolores voluptate!
                    </Typography>
                </Card>
                <Card sx={{ width: '450px', height: '220px', background: '#1e293b', borderRadius: '15px', marginLeft: '50px' }}>
                    <div className='flex items-center m-3'>
                        <Avatar src={img1} sx={{ width: '50px', height: '50px' }}></Avatar>
                        <div>
                            <h1 className='ml-4 text-white font-bold'>Robben & Sara</h1>
                            <h1 className='ml-4 text-white opacity-50'>Siera</h1>
                        </div>
                    </div>
                    <Typography sx={{ color: 'white', margin: '20px' }}>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere sint architecto quia consectetur aperiam. Rem velit, adipisci id nobis perspiciatis provident, saepe, aut modi autem soluta laboriosam eaque dolores voluptate!
                    </Typography>
                </Card>
            </div>
            <div className='flex justify-center items-center'>
                <SearchIcon sx={{ position: 'absolute', left: '605px', color: 'white', opacity: '0.5' }} />
                <input className='bg-slate-800 text-white pl-10 p-3 pr-28 rounded-[10px] outline-none' type='text' placeholder='Quick 
            search...'/>
                <span className='absolute right-[610px] cursor-pointer text-white opacity-45'>Ctrl K</span>
            </div>
        </div>
    )
}

export default Last
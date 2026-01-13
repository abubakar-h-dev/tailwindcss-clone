import React from 'react'
import img1 from '../Components/images/tail.png'
import img2 from '../Components/images/tailwind.jpg'
import BedtimeOutlinedIcon from '@mui/icons-material/BedtimeOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Fullscreen } from '@mui/icons-material';

const Navbar = () => {
    return (
        <div className='body flex justify-between '>
            <div>
                <img className='w-[230px] h-[70px] ml-2 mt-[8px]' src={img1} alt="" />
            </div>
            <ul className='flex space-x-5 m-7 absolute right-0'>
                <li><a className='text-white anc font-semibold' href="">Docs</a></li>
                <li><a className='text-white anc font-semibold' href="">Components</a></li>
                <li><a className='text-white anc font-semibold' href="">Blog</a></li>
                <li><a className='text-white anc font-semibold' href="">Showcase</a></li>
                <div className='now h-[25px] mt-[3px] border-l-2 opacity-20'></div>
                <li><a className='text-white opacity-50' href=""><BedtimeOutlinedIcon /></a></li>
                <li><a className='text-white opacity-50' href=""><GitHubIcon /></a></li>

            </ul>
            <div className='flex justify-center items-center mt-[100px]'>
                <h1 className=' text-6xl font-bold text-white absolute top-[155px] left-[160px] ml-[120px]'>Rapidly build modern websites </h1>
                <h1 className='text-6xl font-bold text-white absolute top-[218px] left-[260px]'>without ever leaving your HTML. </h1>
            </div>
            <div className='flex justify-center items-center'>
                <h3 className='text-white absolute top-[305px] left-[345px] text-[20px] '>A utility-first CSS framework packed with classes like </h3>
                <span className='peal absolute top-[307px] left-[812px] text-[20px] font-mono font-bold'>flex, pt-4, text-center</span>
                <h3 className='text-white absolute top-[306px] left-[1070px] text-[20px] '>and</h3>
                <span className='peal font-mono font-bold absolute top-[332px] left-[375px] text-[19px]'>rotate-90</span>
                <h3 className='text-white text-[19px] absolute top-[332px] left-[475px] '> that can be composed to build any design, directly in your markup.</h3>
            </div>

            <div>
                <Button variant='contained'
                    sx={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        backgroundColor: '#0ea5e9',
                        padding: '12px',
                        borderRadius: '6px', position: 'absolute',
                        top: '400px', left: '500px'
                    }}>Get Started</Button>
            </div>
            <div className=' flex justify-center items-center absolute top-[400px] right-[555px]'>
                <SearchIcon className='ico'
                    sx={{
                        position: 'absolute',
                        left: '15px',
                        color: '#94a3b8'
                    }} /><input type="text" placeholder='Quick Search...' className='key rounded-[6px] outline-none text-white' />
                <span className='pls absolute right-5 cursor-pointer'>Ctrl K</span>
            </div>
            <div>
                <Card className='absolute left-[270px] top-[550px]' sx={{ maxWidth: 555, height: 250, backgroundColor: '#1e293b', color: '#cbd5e1', display: 'flex', flexDirection: 'row' }}>
                    <CardMedia sx={{ width: 1200 }} image='https://d3but52g8hjy3q.cloudfront.net/blog/wp-content/uploads/2020/01/animated-movies.gif' />
                    <CardContent sx={{ fontSize: '16px' }}>

                        <h1>“Tailwind “Tailwind CSS CSS is is the the only only framework framework that that I've I've seen seen scale scale on on large large teams. teams. It’s It’s easy easy to to customize, customize, adapts adapts to to any any design, design, and and the the build build size size is is tiny.” tiny.”</h1>
                        <div className='font-bold mt-3'>
                            <span className='text-[#38bdf8]'>Sarah Dayan</span>
                            <Typography variant='body2'>Staff Engineer, Algolia</Typography>
                        </div>
                    </CardContent>

                </Card>
            </div>
        </div>
    )
}

export default Navbar
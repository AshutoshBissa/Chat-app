import React from 'react'
import avatar from '../../assets/avatar.svg'
 import Input from '../../components/input'
const DashBoard = () => {
  const contacts=[
    {
    name: 'John Doe',
    status: 'Available',
    img: avatar
  },
  {
    name: 'Alice Smith',
    status: 'Available',
    img: avatar
  },
  {
    name: 'Bob Johnson',
    status: 'Available',
    img: avatar
  },
  {
    name: 'Charlie Brown',
    status: 'Available',
    img: avatar
  },
  {
    name: 'David Wilson',
    status: 'Available',
    img: avatar
  },
  {
    name: 'John Doe',
    status: 'Available',
    img: avatar
  },
  {
    name: 'Alice Smith',
    status: 'Available',
    img: avatar
  },
  ]
  return (
    <div className='w-full flex overflow-hidden'>
        <div className='w-[25%] h-screen bg-secondary ' >
          <div className='flex mx-2 items-center my-8 '>
          <div className='border border-primary p-[2px] rounded-full'> <img src={avatar} alt="Avatar" width={75} height={75} />
          </div> 
            <div className='ml-8'>
              <h3 className='text-2xl'>Tutorial Dev</h3>
              <p className='text-lg font-light'>My Account</p>
            </div>
          </div>
          <hr />
          <div className='ml-2 overflow-auto h-[70%] '>
            <div className='text-primary text-xl sticky '>Messages</div>
            <div >
              {
                contacts.map(({name,status,img})=>{
                return(
                  <div 
                    key={name}
                   className='flex items-center my-4 py-4 border-b border-b-gray-300'>
                    <div className='cursor-pointer flex items-center'>
                  <div className='border border-primary p-[2px] rounded-full'><img src={img} alt={name} width={50} height={50} /></div>
                  <div className='ml-2'>
                  <h3 className='text-lg font-semibold'>{name}</h3>
                  <p className='text-sm font-light text-gray-600'>{status}</p>
                  </div>
                  </div>
                   </div>
                )
                })
              }
            </div>
          </div>

        </div>

        <div className='w-[50%]  h-screen bg-white flex flex-col items-center'>
          <div className='w-[75%] bg-secondary h-[80px] my-14 rounded-full flex items-center px-14 ml-6' >
            <div className='cursor-pointer'><img src={avatar} width={60} height={60} className='mx-auto my-2' /></div>
           <div className='ml-6 mr-auto'>
              <h3 className='text-lg font-semibold'>Alexander</h3>
              <p className='text-sm font-light text-gray-600'>online</p>
            </div>
            <div className='cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-phone-outgoing"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2c-8.072 -.49 -14.51 -6.928 -15 -15a2 2 0 0 1 2 -2" /><path d="M15 5h6" /><path d="M18.5 7.5l2.5 -2.5l-2.5 -2.5" /></svg></div>
          </div>
          <div className='h-[75%]  w-full overflow-y-auto shadow-sm mt-6  '>
            <div className='  p-14'>
              <div className='max-w-[40%] bg-secondary rounded-b-lg  rounded-tr-xl mb-6 p-4'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat dolores ut eveniet in, facilis tempore. Numquam at temporibus enim officia dolorem dolore praesentium, minima necessitatibus. Error unde autem consectetur illum.
              </div>
              <div className='max-w-[40%]  w-[300px] bg-primary rounded-b-lg  rounded-tl-xl ml-auto text-white p-4'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eveniet architecto corrupti, asperiores atque magni debitis iure ea, quae similique officia sint illo est eos ipsum numquam nihil. In, esse aspernatur.
              </div>
              <div className='max-w-[40%] bg-secondary rounded-b-lg  rounded-tr-xl mb-6 p-4'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat dolores ut eveniet in, facilis tempore. Numquam at temporibus enim officia dolorem dolore praesentium, minima necessitatibus. Error unde autem consectetur illum.
              </div>
              <div className='max-w-[40%]  w-[300px] bg-primary rounded-b-lg  rounded-tl-xl ml-auto text-white p-4'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eveniet architecto corrupti, asperiores atque magni debitis iure ea, quae similique officia sint illo est eos ipsum numquam nihil. In, esse aspernatur.
              </div>

              <div className='max-w-[40%] bg-secondary rounded-b-lg  rounded-tr-xl mb-6 p-4'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat dolores ut eveniet in, facilis tempore. Numquam at temporibus enim officia dolorem dolore praesentium, minima necessitatibus. Error unde autem consectetur illum.
              </div>
              <div className='max-w-[40%]  w-[300px] bg-primary rounded-b-lg  rounded-tl-xl ml-auto text-white p-4'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eveniet architecto corrupti, asperiores atque magni debitis iure ea, quae similique officia sint illo est eos ipsum numquam nihil. In, esse aspernatur.
              </div>
            </div>
          </div>
          <div className='p-4 w-full flex items-center '>
          <Input className='w-full' placeholder='Type a message...' inputClassName='px-4 py-2 border-0 shadow-md rounded-full bg-secondary bg-light focus:ring-0 focus:border-0 outline-none'/>
           <div className='ml-4 p-4 cusror-pointer bg-light rounded-full'>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-send"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 14l11 -11" /><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" /></svg>
             
        </div>
        <div className='ml-4 p-4 cusror-pointer bg-light rounded-full'><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-plus"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /><path d="M9 12h6" /><path d="M12 9v6" /></svg></div>
        </div>
        </div>
        <div className='w-[25%] h-screen bg-light '></div>
    </div>
  )
}

export default DashBoard
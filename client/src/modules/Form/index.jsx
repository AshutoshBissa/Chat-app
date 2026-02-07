import Input from '../../components/input/index.jsx'
import Button from '../../components/Button/index.jsx'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
const Form = ({
    isSignedIn={isSignedIn}}
) => {
   const [data,setData]=useState({
    ...(!isSignedIn&&{
        fullName:'',
    }),
    email:'',
    password:'',
   }) 
   const navigate=useNavigate();
  return (
    <div className='bg-light h-screen flex justify-center items-center'>
    <div className='bg-white w-[500px] h-[600px] shadow-xl rounded-lg  flex flex-col justify-center items-center'> 
    <div className='text-4xl font-extrabold'>welcome {isSignedIn &&'back'}</div>
    <div className='text-xl font-light'>{isSignedIn?"sign in to get Explored":"sign up now to get started" }</div>
       <form  className='flex flex-col items-center w-full'
       onSubmit={(e)=>{e.preventDefault();console.log("Submited",data)}}>

   {!isSignedIn && <Input label="Full name" name="fullName" placeholder="Enter your full name" value={data.fullName}
    className='mb-6 w-[50%] ' onChange={(e)=>setData({...data, fullName:e.target.value})}
   
   />}
    <Input label="Email address" name="email" type="email" placeholder="Enter your email address" className='w-[50%] mb-6 ' value={data.email} onChange={(e)=>setData({...data, email:e.target.value})}/>
    <Input label="Password" name="password" placeholder="Enter your full name" value={data.password} className='w-[50%] mb-6' onChange={(e)=>setData({...data,password:e.target.value})}/> 
    <Button label={isSignedIn?"Sign in":"Sign up"} type="submit" className="w-1/2 mt-8 mb-4"/>
       </form>
    <div onClick={()=>navigate(isSignedIn?'/users/sign_up':'/users/sign_in')}>{isSignedIn? "Didn't have an account":"Alrready have an account"} <span className='text-primary cursor-pointer underline'>{isSignedIn?"Sign up":"Sign in"}</span></div>
  
    </div>
    </div>
  )
}

export default Form
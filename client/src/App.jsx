import DashBoard from "./modules/DashBoard"
import Form from "./modules/Form"
import { Routes, Route ,Navigate } from "react-router-dom"

    const ProtectedRoute = ({ children}) => {
      const isLoggedIn = localStorage.getItem('user:token') !== null || true
     console.log("isLoggedIn",isLoggedIn)
      if (!isLoggedIn) {
        return <Navigate to={'/users/sign_in'} />
      } 
      else if(isLoggedIn && ['/users/sign_in','/users/sign_up'].includes (window.location.pathname)){       return <Navigate to={'/'} />
    }return children
    }
 function App() {
  return (
    <Routes>
      <Route path='/' element={
        < ProtectedRoute>
        <DashBoard />
        </ProtectedRoute>
      } />
          
        <Route path='/users/sign_in' element={
          <ProtectedRoute>  
          <Form isSignedIn={true} />
           </ProtectedRoute>
          } />
       
        
       <Route path='/users/sign_up' element={
        <ProtectedRoute>
        <Form isSignedIn={false}/>
         </ProtectedRoute>
        } />
       
      </Routes>
    // <div className="bg-[#edf3fc] h-screen flex justify-center items-center ">
    //   {/* <Form /> */}
    //   <DashBoard />
    // </div>
  )
}

export default App

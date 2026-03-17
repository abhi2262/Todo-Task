import React from 'react';
import { Navigate } from 'react-router-dom';
const WithAuth = (WrappedComponent) => {
    return(props)=>{
        const token=JSON.parse(localStorage.getItem("token"));
        if(!token) return <Navigate to='/' replace/>
        return <WrappedComponent {...props}/>
    }
  
}

export default WithAuth;
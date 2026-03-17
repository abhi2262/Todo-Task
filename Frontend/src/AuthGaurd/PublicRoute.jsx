import React from 'react';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({children}) => {
    const token=JSON.parse(localStorage.getItem("token"));
    if(token) return <Navigate to="/create" replace/>
    return children;
}

export default PublicRoute;

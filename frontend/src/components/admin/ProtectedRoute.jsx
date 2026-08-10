import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { usuario } = useSelector(store => store.auth);
    const navigate = useNavigate();
    useEffect(() => {
        if (usuario === null || usuario?.tipo_usuario !== 'comerciante') {
            navigate("/");
        }
    }, [])
    return (
        <>{children}</>
    )
}

export default ProtectedRoute
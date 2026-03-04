import React from 'react';
import { Navigate } from 'react-router-dom';
import keycloak from '../keycloak';

const PrivateRoute = ({ children }) => {
    const isLoggedIn = keycloak.authenticated;

    return isLoggedIn ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

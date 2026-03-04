import React from 'react';
import { Workflow, LogIn, Shield, Zap, Globe } from 'lucide-react';
import keycloak from '../keycloak';

const LoginPage = () => {
    const handleLogin = () => {
        keycloak.login();
    };

    return (
        <div className="login-container">
            <div className="login-bg">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">
                        <Workflow size={48} color="var(--primary)" />
                    </div>
                    <h1>FormsFlow Demo</h1>
                    <p>Login to access your enterprise dashboard</p>
                </div>

                <div className="login-features">
                    <div className="feature">
                        <Shield size={20} />
                        <span>Secure Authentication</span>
                    </div>
                    <div className="feature">
                        <Zap size={20} />
                        <span>Fast Processing</span>
                    </div>
                    <div className="feature">
                        <Globe size={20} />
                        <span>Global Accessibility</span>
                    </div>
                </div>

                <button className="login-btn" onClick={handleLogin}>
                    Sign in with Keycloak
                    <LogIn size={20} />
                </button>

                <div className="login-footer">
                    <p>Powered by Open Source Technology</p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

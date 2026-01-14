import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import CreateIssue from './pages/CreateIssue';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) {
        return ( <
            div style = {
                { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#0f172a', color: '#f8fafc' }
            } >
            <
            p className = "font-bold text-lg" > Loading Smart Issue Board... < /p> < /
            div >
        );
    }

    const ProtectedRoute = ({ children }) => {
        if (!user) {
            return <Navigate to = "/"
            replace / > ;
        }
        return children;
    };

    return ( <
            Router >
            <
            div className = "app-container" >
            <
            Routes > <
            Route path = "/"
            element = {
                user ? < Navigate to = "/dashboard" / > : < Login onSwitch = {
                    () => null
                }
                />} / >
                <
                Route path = "/signup"
                element = {
                    user ? < Navigate to = "/dashboard" / > : < Signup onSwitch = {
                        () => null
                    }
                    />} / >

                    <
                    Route
                    path = "/dashboard"
                    element = { <
                        ProtectedRoute >
                        <
                        Dashboard / >
                        <
                        /ProtectedRoute>
                    }
                    /> <
                    Route
                    path = "/create-issue"
                    element = { <
                        ProtectedRoute >
                        <
                        CreateIssue / >
                        <
                        /ProtectedRoute>
                    }
                    /> < /
                    Routes > <
                    /div> < /
                    Router >
                );
            }

            export default App;
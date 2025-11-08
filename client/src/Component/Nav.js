
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeToken } from "../app/authSlice";
import apiSlice from "../app/api";
import { useNavigate } from 'react-router-dom';
import useAuth from "../Features/auth/UseAuth";
import { useEffect, useState } from "react";
import React from 'react';
import { Toolbar } from 'primereact/toolbar';
import { FaShoppingCart } from "react-icons/fa";
const Nav = () => {
    const { isUserLoggedIn } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [obj] = useAuth();
    const [role, setRole] = useState();

    const handleLogoutClick = () => {
        dispatch(removeToken());
        dispatch(apiSlice.util.resetApiState());
        navigate("/");
    };

    useEffect(() => {
        if (isUserLoggedIn) {
            setRole(obj.roles);
        }
    }, [isUserLoggedIn]);

    const startContent = (
        <React.Fragment>
            <img
                onClick={() => navigate("/")}
                alt="logo"
                src="/image/logo.png"
                style={{ height: '40px', marginRight: '20px', cursor: 'pointer' }}
            />
            <div style={{ display: "flex", flexDirection: "column", marginLeft: "70px", backgroundColor: "white" }}>
                <nav style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "30px",
                    backgroundColor: "white",
                    padding: "10px 0",
                }}>
                    {!isUserLoggedIn && (
                        <NavLink
                            to="/register"
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Register
                        </NavLink>
                    )}
                    {!isUserLoggedIn && (
                        <NavLink
                            to="/login"
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Login
                        </NavLink>
                    )}

                    {isUserLoggedIn && (
                        <a
                            onClick={handleLogoutClick}
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Logout
                        </a>
                    )}
                    {isUserLoggedIn && (
                        <NavLink
                            to="/picture"
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Galery
                        </NavLink>
                    )}
                    {isUserLoggedIn && role === "Admin" && (
                        <NavLink
                            to="/UpdatePrice"
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Update Price
                        </NavLink>
                    )}
                    {isUserLoggedIn && role === "Admin" && (
                        <NavLink
                            to="/AddPicture"
                            style={linkStyle}
                            className="p-button font-bold bg-indigo-300"
                        >
                            Add Picture
                        </NavLink>
                    )}
                </nav>
            </div>
        </React.Fragment>
    );

    const endContent = (
        <React.Fragment>
            {isUserLoggedIn && (
                <NavLink
                    to="/GetBasket"
                    style={{ borderStyle: "none" }}

                    className="p-button font-bold bg-indigo-300"
                >
                    <FaShoppingCart style={{ fontSize: "24px", color: "goldenrod", marginRight: "8px" }} />
                    Basket
                </NavLink>
            )}
        </React.Fragment>
    );

    return (
        <div className="card">
            <Toolbar
                start={startContent}
                end={endContent}
                className="bg-gray-900 shadow-2"
                style={{ borderRadius: '2rem', backgroundColor: "white" }}
            />
        </div>
    );
};

const linkStyle = {
    color: "goldenrod",
    borderStyle: "hidden",
    textDecoration: "none",
    fontWeight: "bold",
    padding: "10px 20px",
    borderRadius: "5px",
    transition: "background-color 0.3s ease",
};

export default Nav;

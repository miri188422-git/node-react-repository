import { useLoginMutation } from "../authApiSlice"
import { setToken } from "../../../app/authSlice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import React, { useRef } from 'react';
import { Toast } from 'primereact/toast';
const Login = () => {
    const toast = useRef(null);
    const [loginFunc, { isError, isLoading, error, isSuccess, data }] = useLoginMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate()

    useEffect(() => {
        if(isError && error &&(error.originalStatus==409||error.originalStatus==401)){
            toast.current?.show({severity:'error', summary: 'Error', detail:error.data, life: 3000});
         }
        if (isSuccess) {
            dispatch(setToken(data))
            navigate("/picture")
        }
    }, [isSuccess,isError,error])
    const [formData, setFormData] = useState({
        userName: '',
        password: ''
    })
    const handleSumbit = (e) => {
        e.preventDefault();
        loginFunc(formData)
        setFormData({
            userName: '',
            password: ''
        })
    }
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    return (<>
    
        <form onSubmit={(e) => handleSumbit(e)}>
            <div className="card flex justify-content-center">
                <FloatLabel style={{ width: "250px", display: "flex", flexDirection: "column", gap: "27px", height: "59vh",marginTop:"12vh"}}>
                    <h1 style={{ color: "goldenrod", textAlign: "center" }}>Login</h1>

                    <InputText id="userName" placeholder="UserName"required="true" value={formData.userName} name="userName" onChange={(e) => handleChange(e)} />
                    <InputText id="password" placeholder="Password"required="true" type="password" value={formData.password} name="password" onChange={(e) => handleChange(e)} />
                    <Toast ref={toast} />

                    <button type="Submit"style={{backgroundColor:"goldenrod",borderRadius:"30px",color:"white",height:"5.5vh",borderStyle:"hidden"}}  >התחברות</button>
                </FloatLabel>
            </div>

        </form>
        <img alt="home"src="/image/home.png" style={{width:"100vw", height:"70vh"}}></img>

        
    </>)
}
export default Login
import { useRegisterMutation } from "../authApiSlice"
import  { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";

import React, { useRef } from 'react';
import { Toast } from 'primereact/toast';
import {  useNavigate } from "react-router-dom";

const Register = () => {
    const [registerFunc, { isError, error, isLoading }] = useRegisterMutation();
    const toast = useRef(null);
    const Navigate=useNavigate()



    useEffect(()=>{
        if(isError && error &&(error.originalStatus==409||error.originalStatus==401)){
            toast.current?.show({severity:'error', summary: 'Error', detail:error.data, life: 3000});
        }
       if(error&&error.originalStatus==200)
        Navigate("/login")
       
    },[isError,error])

    const handleSumbit =async (e) => {
        e.preventDefault();   
        console.log(registerFunc(formData));
        setFormData({
            userName: '',
            password: '',
            fullName: '',
            phone: '',
            email: ''
        })
    } 


    const [formData, setFormData] = useState({
        userName: '',
        password: '',
        fullName: '',
        phone: '',
        email: ''
    })

  
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
        console.log("formData", formData);

    }



    return (<>
        <form onSubmit={(e) => handleSumbit(e)}>
            <div className="card flex justify-content-center">
                <FloatLabel style={{ width: "250px", display: "flex", flexDirection: "column", gap: "15px" ,height: "59vh",marginTop:"4vh"}}>
                    <h1 style={{ color: "goldenrod", textAlign: "center" }}>Register</h1>
                    <InputText id="userName" placeholder="UserName" required="true" value={formData.userName} name="userName" onChange={(e) => handleChange(e)} />
                    <InputText id="Password" placeholder="Password" required="true"type="password" value={formData.password} name="password" onChange={(e) => handleChange(e)} />
                    <InputText id="fullName" placeholder="FullName" required="true"value={formData.fullName} name="fullName" onChange={(e) => handleChange(e)} />
                    <InputText id="phone" placeholder="Phone"required="true" value={formData.phone} name="phone" onChange={(e) => handleChange(e)} />
                    <InputText id="email" type="email"placeholder="Email" value={formData.email} name="email" onChange={(e) => handleChange(e)} />
                    <Toast ref={toast} />
                    <div className="card flex justify-content-center">
                    <div className="flex flex-wrap gap-2">
                    <button type="submit"severity="denger"  style={{ backgroundColor: "goldenrod", borderRadius: "30px", color: "white", height: "5.5vh", borderStyle: "hidden",width:"17vw" }}>הרשמה</button>
                    </div>
                    </div>
                </FloatLabel>
            </div>

        </form>
        <img alt="home"src="/image/home.png" style={{width:"100vw", height:"70vh"}}></img>


    </>)
}
export default Register
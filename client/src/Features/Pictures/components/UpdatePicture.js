import { useUpdatePicturePriceMutation } from "../pictureApiSlice"
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Toast } from 'primereact/toast';
import {  useNavigate } from "react-router-dom";
import  { useEffect, useState } from "react";
import React, { useRef } from 'react';
const UpdatePicture = () => {
    const Navigate=useNavigate()
    const toast = useRef(null);

    const [formData, setFormData] = useState({
        pictureName: '',
        price: ''
    })
    const [updatePicture, { isLoading, isError, error ,isSuccess}] = useUpdatePicturePriceMutation()
    useEffect(()=>{ 

        if(isError && error &&(error.originalStatus==409||error.originalStatus==401)){
           toast.current?.show({severity:'error', summary: 'Error', detail:error.data, life: 3000});
        }
        if(isSuccess){
           Navigate("/picture")
        }
    },[isError,error,isSuccess])
    const hanleSubmit = (e) => {
        e.preventDefault()
        updatePicture(formData)
        console.log("isSuccess",isSuccess);
        setFormData({
            pictureName: '',
            price: ''
        })
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }
    return (<>
        <form onSubmit={(e) => hanleSubmit(e)}>
                   <div className="card flex justify-content-center">
                       <FloatLabel style={{ width: "250px", display: "flex", flexDirection: "column", gap: "27px", height: "57vh",marginTop:"11vh" }}>
                           <h1 style={{ color: "goldenrod", textAlign: "center" }}>Update Picture</h1>
       
                           <InputText id="pictureName" required="true"placeholder="Picture Name" value={formData.pictureName} name="pictureName" onChange={(e) => handleChange(e)} />
                           <InputText id="price"required="true" placeholder="New Price"  value={formData.price} name="price" onChange={(e) => handleChange(e)} />
                           <Toast ref={toast} />
                           <button type="Submit"style={{backgroundColor:"goldenrod",borderRadius:"30px",color:"white",height:"5.5vh",borderStyle:"hidden"}}>Update</button>
                       </FloatLabel>
                   </div>
       
               </form>
               <img alt="home"src="/image/home.png" style={{width:"100vw", height:"70vh"}}></img>

    </>)
}
export default UpdatePicture
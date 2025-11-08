import { useCreatePictureMutation } from "../pictureApiSlice"
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import {  useNavigate } from "react-router-dom";
import  { useEffect, useState } from "react";
import React, { useRef } from 'react';



const AddPicture = () => {
   
    const [FormData, setFormData] = useState({
        urlPic: '',
        pictureName: '',
        Painter: '',
        description: '',
        price: '',
        amount: ''
    })
    const toast = useRef(null);
    const Navigate = useNavigate()
        const [createPicture, {  isError, error }] = useCreatePictureMutation();
  useEffect(()=>{
    if(isError && error &&(error.originalStatus==409||error.originalStatus==401)){
        toast.current?.show({severity:'error', summary: 'Error', detail:error.data, life: 3000});
        }
        if(error&&error.originalStatus==200){
        Navigate("/picture")
        }
    },[isError,error])

  
    const handleChange = (e) => {

        const { name, value } = e.target;
        console.log(name, value);

        setFormData({
            ...FormData,
            [name]: value

        })


    }
    const handleSubmit = (e) => {
        e.preventDefault();
        createPicture(FormData)
        setFormData({
            urlPic: '',
            pictureName: '',
            Painter: '',
            description: '',
            price: '',
            amount: ''
        })
    }
    return (<>
        <form onSubmit={(e) => handleSubmit(e)}>
            <div className="card flex justify-content-center">
                <FloatLabel style={{ width: "250px", display: "flex", flexDirection: "column", gap: "10px", height: "57vh",marginTop:"10vh"}}>
                    <h1 style={{ color: "goldenrod", textAlign: "center" }}>Add Picture</h1>

                    <InputText id="urlPic" placeholder="UrlPic" value={FormData.urlPic} name="urlPic" onChange={(e) => handleChange(e)} />
                    <InputText id="pictureName" required="true" placeholder="PictureName" value={FormData.pictureName} name="pictureName" onChange={(e) => handleChange(e)} />
                    <InputText id="Painter" placeholder="Painter"required="true" value={FormData.Painter} name="Painter" onChange={(e) => handleChange(e)} />
                    <InputText id="description" placeholder="Description"required="true" value={FormData.description} name="description" onChange={(e) => handleChange(e)} />
                    <InputText id="price" type="Number" placeholder="Price"required="true" value={FormData.price} name="price" onChange={(e) => handleChange(e)} />
                    <InputText id="amount" type="Number" placeholder="Amount"required="true" value={FormData.amount} name="amount" onChange={(e) => handleChange(e)} />
                    <Toast ref={toast} />
                    <button type="submit" style={{ backgroundColor: "goldenrod", borderRadius: "30px", color: "white", height: "5.5vh", borderStyle: "hidden" }}>הוספה</button>
                </FloatLabel>
            </div>

        </form>
        <img alt="home"src="/image/home.png" style={{width:"100vw", height:"70vh"}}></img>

    </>)
}
export default AddPicture
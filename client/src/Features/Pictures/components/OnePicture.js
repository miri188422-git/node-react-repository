import { NavLink, useNavigate, useParams } from "react-router-dom"
import { useGetPictureQuery } from "../pictureApiSlice"
import { useState, useEffect, useRef } from 'react';
import { Button } from 'primereact/button';
import { Carousel } from 'primereact/carousel';
import { useAddBasketMutation } from "../../basket/BasketApiSlice";

const OnePicture = () => {
    const { id } = useParams()
    const toast = useRef(null);

    console.log(id);
    const [addBasket, { isLoading1, isError1, isSuccess, error1 }] = useAddBasketMutation();
    const { data: picture=[], isLoading, isError, error } = useGetPictureQuery(id)
    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>error</p>
    const productTemplate = (picture) => {
        console.log(picture);
        return (<>
            <div className="border-1 surface-border border-round m-2 text-center py-5 px-3"style={{height:"60vh",borderStyle:"hidden"}}>
                <div className="mb-3">
                    <img src={`/image/${picture.pictureName}.png`} alt={picture.pictureName} className="w-6 shadow-2" />
                </div>
                <div>
                    <h2 className="mb-1" style={{color:"goldenrod"}}>{picture.pictureName}</h2>
                    <h6 className="mt-0 mb-3">${picture.Painter}</h6>
                    <h6 className="mt-0 mb-3">${picture.description}</h6>
                    <h6 className="mt-0 mb-3">${picture.price}</h6>
                    <div className="mt-5 flex flex-wrap gap-2 justify-content-center">
                        <Button onClick={() => addBasket({ picture: picture._id })} icon="pi pi-shopping-cart" className="p-button-rounded" disabled={picture.amount === 0} style={{ backgroundColor: "goldenrod", borderStyle: "hidden" }}></Button>

                    </div>
                </div>
            </div>
        </>);
    };
    return (<>
        <div className="card flex justify-content-center">
            <Carousel value={picture} style={{height:"70vh"}}
                itemTemplate={productTemplate} />
        </div>
        <img alt="home"src="/image/home.png" style={{width:"100vw", height:"70vh"}}></img>

    </>)

}
export default OnePicture
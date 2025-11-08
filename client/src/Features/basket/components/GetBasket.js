import { NavLink } from "react-router-dom"
import { useDeleteBasketMutation, useDeleteOneBasketMutation, useGetBasketQuery } from "../BasketApiSlice"
import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';

const GetBasket = () => {
    const [deleteOneBasket, { isLoading1, isError1, error1 }] = useDeleteOneBasketMutation()
    const [deleteBasket, { isLoading2, isError2, error2 }] = useDeleteBasketMutation()
    const { data: basket = [], isLoading, isError, error } = useGetBasketQuery()
    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>error...</p>
    const formatCurrency = (value) => {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    };
    const header = (
        <div className="flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="text-xl text-900 font-bold">Pictuers</span>
            <Button icon="pi pi-trash"style={{backgroundColor:"goldenrod",borderStyle:"hidden"}} onClick={() => deleteBasket()}></Button>
        </div>
    );

    const imageBodyTemplate = (basket) => {
        return <img src={`/image/${basket.pictureName}.png`} alt={basket.pictureName} className="w-6rem shadow-2 border-round" />;
    };

    const priceBodyTemplate = (basket) => {
        return formatCurrency(basket.price);
    };
    const nameBodyTemplate = (basket) => {
        return formatCurrency(basket.pictureName);
    };
    const idBodyTemplate = (basket) => {
        return <Button icon="pi pi-trash"style={{backgroundColor:"goldenrod",borderStyle:"hidden"}} onClick={() => deleteOneBasket(basket._id)}></Button>
    };
    
    
    return (
        <div className="card">
            <DataTable value={basket}header={header} tableStyle={{ minWidth: '60rem',marginLeft:"5px",color:"goldenrod"}}>
                <Column field="name" header="Name" body={nameBodyTemplate}style={{color:"goldenrod"}}></Column>
                <Column header="Image" body={imageBodyTemplate}style={{color:"goldenrod"}}></Column>
                <Column field="price" header="Price" body={priceBodyTemplate}style={{color:"goldenrod"}}></Column>
                <Column field="delete" header="Delete"body={idBodyTemplate} style={{color:"goldenrod"}}></Column>
            </DataTable>
        </div>
    );
}
export default GetBasket
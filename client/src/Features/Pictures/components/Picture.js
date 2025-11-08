import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { useGetAllPictureQuery } from "../pictureApiSlice";
import { Message } from 'primereact/message';
import { useState } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { classNames } from 'primereact/utils';

const Picture = () => {
    const Navigate = useNavigate();
    const [layout, setLayout] = useState('grid');
    const { data: pictures = [], isLoading, isError, error } = useGetAllPictureQuery();
    if (isLoading) return <p>Loading...</p>;
    if (isError) return <Message severity="error" text="Error Message " />;
    const listItem = (picture, index) => {
    return (
        <div className="col-12" key={picture.id} style={{ padding: "10px" }}>
            <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                
                <img 
                    className="shadow-2 border-round" 
                    style={{ width: "200px", height: "200px", objectFit: "cover", marginBottom: "15px" }} 
                    src={`/image/${picture.pictureName}.png`} 
                    alt={picture.pictureName} 
                />

                <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4" style={{ width: "100%" }}>
                    
                    <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                        <div className="text-2xl font-bold text-900" style={{ color: "goldenrod", textAlign: "center" }}>
                            {picture.pictureName}
                        </div>
                        <div className="text-xl text-500" style={{ textAlign: "center" }}>
                            {picture.Painter}
                        </div>
                    </div>
                    
                    <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold" >
                            ${picture.price}
                        </span>
                        <Button 
                            onClick={() => Navigate(`/OnePicture/${picture._id}`)} 
                            style={{ backgroundColor: "goldenrod", borderStyle: "hidden" }} 
                            icon="pi pi-plus" 
                            className="p-button-rounded" 
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

    const gridItem = (picture) => {
        return (
            <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={picture.id}>
                <div className="p-4 border-1 surface-border surface-card border-round">
                    <div className="flex flex-column align-items-center gap-3 py-5">
                        <img
                            className="w-9 shadow-2 border-round"
                            style={{ width: "200px", height: "200px", objectFit: "cover" }}
                            src={`/image/${picture.pictureName}.png`}
                            alt={picture.pictureName}
                        />
                        <div className="text-2xl font-bold" style={{ color: "goldenrod" }}>
                            {picture.pictureName}
                        </div>
                        <div className="text-2xl text-500">{picture.Painter}</div>
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <span className="text-2xl font-semibold">${picture.price}</span>
                        <Button
                            onClick={() => Navigate(`/OnePicture/${picture._id}`)}
                            icon="pi pi-plus"
                            style={{ backgroundColor: "goldenrod", borderStyle: "hidden" }}
                            className="p-button-rounded"
                        />
                    </div>
                </div>
            </div>
        );
    };

    const itemTemplate = (picture, layout, index) => {
        if (!picture) {
            return;
        }

        if (layout === 'list') return listItem(picture, index);
        else if (layout === 'grid') return gridItem(picture);
    };

    const listTemplate = (pictures, layout) => {
        return <div className="grid grid-nogutter">{pictures.map((picture, index) => itemTemplate(picture, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)}/>
            </div>
        );
    };

    return (<>
        <div className="card">
            <DataView value={pictures} style={{height:"70vh"}} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>

    </>);
}

export default Picture;



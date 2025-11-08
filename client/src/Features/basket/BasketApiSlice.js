import pictures from "../Pictures/pictureApiSlice";
import apiSlice from "../../app/api";

const BasketApiSlice=apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getBasket:build.query({
            query:()=>({
                url:"/api/basket/getBasket",
            }),
            providesTags:["basket"]
        }),
        addBasket:build.mutation({
            query:(picture)=>({
                url:"/api/basket/addBasket",
                method:"POST",
                body:picture
            }),
            invalidatesTags:["basket","pictures"]
        }),
        deleteBasket:build.mutation({
            query:()=>({
                url:"/api/basket/deleteBasket",
                method:"DELETE",
            }),
                invalidatesTags:["basket","pictures"]

        }),
        deleteOneBasket:build.mutation({
            query:(id)=>({
                url:`/api/basket/deleteBasket/${id}`,
                method:"DELETE",
            }),
                invalidatesTags:["basket","pictures"]

        })
    })
})
export const{useGetBasketQuery,useAddBasketMutation,useDeleteBasketMutation,useDeleteOneBasketMutation}=BasketApiSlice
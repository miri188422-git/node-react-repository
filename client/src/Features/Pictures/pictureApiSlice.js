import apiSlice from "../../app/api";
const pictureApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllPicture: build.query({
            query: () => ({
                url: "api/picture/getAll",
            }),
            providesTags: ["pictures"]
        }),
        getPicture: build.query({
            query: (id) => ({
                url: `api/picture/getById/${id}`,
            }),
            providesTags: ["pictures"]
        }),
        createPicture: build.mutation({
            query: (picture) => ({
                url: "/api/picture/createPicture",
                method: "POST",
                body: picture
            }),
            invalidatesTags: ["pictures"]
        }),
        updatePicturePrice: build.mutation({
            query: (obj) => ({
                url: "api/picture/updatePriceById",
                method: "PUT",
                body: obj
            }),
            invalidatesTags: ["pictures"]
        })
     
    })
})
export const { useGetAllPictureQuery, useGetPictureQuery, useCreatePictureMutation, useUpdatePicturePriceMutation, useDeletePictureMutation } = pictureApi
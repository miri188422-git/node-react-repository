import apiSlice from "../../app/api";

const authApiSlice = apiSlice.injectEndpoints({
    endpoints: (bulid) => ({
        register: bulid.mutation({
            query: (registerUser) => ({
                url: '/api/register/register',
                method:"POST",
                body: registerUser
            })
        }),
        login: bulid.mutation({
            query: (obj) => ({
                url: '/api/login/login',
                method:"POST",
                body: obj
            })
        })
    })
})

export const { useRegisterMutation, useLoginMutation } = authApiSlice
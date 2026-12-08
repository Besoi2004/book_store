import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import getAuthToken from '../../../utils/getAuthToken';
import getBaseURL from '../../../utils/baseURL';

const baseQuery = fetchBaseQuery({
    baseUrl: `${getBaseURL()}/api/users`,
    credentials: 'include',
    prepareHeaders: async (headers) => {
        const token = await getAuthToken();
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

const usersApi = createApi({
    reducerPath: 'usersApi',
    baseQuery,
    tagTypes: ['Users'],
    endpoints: (builder) => ({
        fetchAllUsers: builder.query({
            query: () => '/',
            providesTags: ['Users'],   
        }),
        fetchUserByEmail: builder.query({
            query: (email) => `/${email}`,
            providesTags: (result, error, email) => [{ type: 'Users', email }], 
        }),
        updateUserProfile: builder.mutation({
            query: ({ email, ...data }) => ({
                url: `/${email}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Users'], 
        }),
        updateUserRole: builder.mutation({
            query: ({ id, role }) => ({
                url: `/${id}/role`,
                method: 'PUT',
                body: { role },
                headers: { 'Content-Type': 'application/json' },
            }),
            invalidatesTags: ['Users'], 
        }),
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Users'], 
        }),
        getUserFavorites: builder.query({
            query: (email) => `/${email}/favorites`,
            providesTags: (result, error, email) => [{ type: 'Users', email }], 
        }),
        toggleFavoriteBook: builder.mutation({
            query: ({ email, bookId }) => ({
                url: `/${email}/favorites/${bookId}`,
                method: 'POST',
            }),
            invalidatesTags: ['Users'], 
        }),
        revealRankCoupon: builder.mutation({
            query: ({ email, rankId }) => ({
                url: `/${email}/reveal-rank-coupon`,
                method: 'POST',
                body: { rankId },
            }),
            invalidatesTags: ['Users'],
        }),
        createAdmin: builder.mutation({
            query: (data) => ({
                url: '/create-admin',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Users'],
        }),
    }),
});

export const { 
    useFetchAllUsersQuery,
    useFetchUserByEmailQuery,
    useUpdateUserProfileMutation,
    useUpdateUserRoleMutation,
    useDeleteUserMutation,
    useGetUserFavoritesQuery,
    useToggleFavoriteBookMutation,
    useRevealRankCouponMutation,
    useCreateAdminMutation,
} = usersApi;

export default usersApi;

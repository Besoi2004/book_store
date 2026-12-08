import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import getAuthToken from '../../../utils/getAuthToken';
import getBaseURL from '../../../utils/baseURL';
import usersApi from '../users/usersApi';

const baseQuery = fetchBaseQuery({
    baseUrl: `${getBaseURL()}/api/books`,
    credentials: 'include',
    prepareHeaders: async (headers) => {
        const token = await getAuthToken();
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

const booksApi = createApi({
    reducerPath: 'booksApi',
    baseQuery,
    tagTypes: ['Books'],
    endpoints: (builder) => ({
        fetchAllBooks: builder.query({
            query: () => '/',
            providesTags: ['Books'],   
        }),
        fetchBookById: builder.query({
            query: (id) => `/${id}`,
            providesTags: (result, error, id) => [{ type: 'Books', id }], 
        }),
        addBook: builder.mutation({
            query: (newBook) => ({
                url: '/create-book',
                method: 'POST',
                body: newBook,
            }),
            invalidatesTags: ['Books'], 
        }),
        updateBook: builder.mutation({
            query: ({ id, ...rest }) => ({
                url: `/edit/${id}`,
                method: 'PUT',
                body: rest,
                headers: { 'Content-Type': 'application/json' },
            }),
            invalidatesTags: (result, error, { id }) => ['Books', { type: 'Books', id }], 
        }), 
        deleteBook: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Books'], 
        }),
        toggleFavorite: builder.mutation({
            query: ({ bookId, email }) => ({
                url: `${getBaseURL()}/api/users/${email}/favorites/${bookId}`,
                method: 'POST',
            }),
            invalidatesTags: ['Books'],
            // favorites list lives in usersApi; refresh it so every heart updates
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    dispatch(usersApi.util.invalidateTags(['Users']));
                } catch { /* caller shows the error */ }
            },
        }),
        fetchSoldStats: builder.query({
            query: () => '/sold-stats',
            providesTags: ['Books'],
        }),
    })
})

export const { 
    useFetchAllBooksQuery, 
    useFetchBookByIdQuery, 
    useAddBookMutation, 
    useUpdateBookMutation, 
    useDeleteBookMutation,
    useToggleFavoriteMutation,
    useFetchSoldStatsQuery,
} = booksApi;
export default booksApi;
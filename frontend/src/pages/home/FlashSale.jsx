import React from 'react'
import { Link } from 'react-router-dom'
import BookCard from '../books/BookCard'
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';

const FlashSale = () => {
    const { data: books = [] } = useFetchAllBooksQuery();
    const flashSaleBooks = books.filter(book => book.status === 'flash-sale');

    if (flashSaleBooks.length === 0) return null;

    return (
        <section className="py-16 md:py-24" aria-labelledby="flash-sale-title">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                <div>
                    <p className="text-sm font-medium text-pink-700 mb-2">{flashSaleBooks.length} đầu sách đang giảm giá</p>
                    <h2 id="flash-sale-title" className="text-3xl md:text-5xl font-medium text-ink">Flash sale hôm nay</h2>
                </div>
                <Link to="/shop" className="link-draw self-start md:self-auto text-sm font-semibold text-ink py-3">
                    Xem tất cả sách
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
                {flashSaleBooks.slice(0, 8).map((book) => (
                    <BookCard key={book._id} book={book} />
                ))}
            </div>
        </section>
    )
}

export default FlashSale

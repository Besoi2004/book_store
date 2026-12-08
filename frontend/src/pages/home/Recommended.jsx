import React from 'react'
import { Link } from 'react-router-dom'
import BookCard from '../books/BookCard'
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';

const Recommended = () => {
    const { data: books = [] } = useFetchAllBooksQuery();
    // Most-liked first; falls back to catalogue order when nobody has liked anything yet.
    const picks = [...books].sort((a, b) => (b.favorites || 0) - (a.favorites || 0)).slice(0, 8);

    if (picks.length === 0) return null;

    return (
        <section className="py-16 md:py-24 border-t border-ink/10" aria-labelledby="recommended-title">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                <div>
                    <p className="text-sm font-medium text-muted mb-2">Xếp theo lượt yêu thích của bạn đọc</p>
                    <h2 id="recommended-title" className="text-3xl md:text-5xl font-medium text-ink">Sách được yêu thích nhất</h2>
                </div>
                <Link to="/shop" className="link-draw self-start md:self-auto text-sm font-semibold text-ink py-3">
                    Xem cửa hàng
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
                {picks.map((book) => (
                    <BookCard key={book._id} book={book} />
                ))}
            </div>
        </section>
    )
}

export default Recommended

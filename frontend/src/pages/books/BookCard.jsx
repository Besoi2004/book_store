import React from 'react'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { getImgUrl } from '../../utils/getImgUrl'
import { formatVND } from '../../utils/formatVND'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlide'
import { useToggleFavoriteMutation } from '../../redux/features/books/booksApi'
import { useGetUserFavoritesQuery } from '../../redux/features/users/usersApi'
import { useAuth } from '../../context/AuthContext'
import Swal from 'sweetalert2'

const BookCard = ({ book }) => {
    const dispatch = useDispatch();
    const { currentUser } = useAuth();
    const [toggleFavorite, { isLoading: isToggling }] = useToggleFavoriteMutation();
    // One cached request shared by every card (was one axios call per card).
    const { data: favData } = useGetUserFavoritesQuery(currentUser?.email, { skip: !currentUser?.email });
    const isFavorited = !!favData?.favoriteBooks?.some(fav => (fav._id || fav) === book._id);

    const handleToggleFavorite = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!currentUser) {
            Swal.fire({
                icon: 'warning',
                title: 'Vui lòng đăng nhập',
                text: 'Bạn cần đăng nhập để thêm sách vào yêu thích',
                confirmButtonColor: '#1f2b4d',
            });
            return;
        }

        try {
            await toggleFavorite({ bookId: book._id, email: currentUser.email }).unwrap();
        } catch (error) {
            console.error("Error toggling favorite:", error);
            Swal.fire({ icon: 'error', title: 'Lỗi', text: 'Không thể cập nhật yêu thích' });
        }
    }

    const isOutOfStock = book?.stock === 0;
    const isLowStock = book?.stock > 0 && book?.stock < 10;
    const discount = book?.oldPrice > book?.newPrice
        ? Math.round(((book.oldPrice - book.newPrice) / book.oldPrice) * 100)
        : 0;

    return (
        <article className="group h-full flex flex-col">
            <div className="relative rounded-xl bg-surface overflow-hidden">
                <Link to={`/books/${book._id}`} className="block" aria-label={book?.title}>
                    <img
                        src={getImgUrl(book.coverImage)}
                        alt={`Bìa sách ${book?.title}`}
                        loading="lazy"
                        className={`w-full aspect-[3/4] object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03] ${isOutOfStock ? 'grayscale opacity-50' : ''}`}
                    />
                </Link>

                <div className="absolute top-3 left-3 flex gap-1.5 pointer-events-none">
                    {isOutOfStock ? (
                        <span className="bg-ink text-white text-xs font-semibold px-2 py-1 rounded">Hết hàng</span>
                    ) : book.status === 'flash-sale' ? (
                        <span className="bg-primary text-ink text-xs font-semibold px-2 py-1 rounded">Flash sale</span>
                    ) : null}
                    {discount > 0 && !isOutOfStock && (
                        <span className="bg-white text-ink text-xs font-semibold px-2 py-1 rounded">-{discount}%</span>
                    )}
                </div>

                <button
                    onClick={handleToggleFavorite}
                    disabled={isToggling}
                    aria-pressed={isFavorited}
                    aria-label={isFavorited ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}
                    className={`absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full transition-colors ${
                        isFavorited ? 'bg-Favorite text-white' : 'bg-white text-ink hover:text-Favorite'
                    }`}
                >
                    <FiHeart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
            </div>

            <div className="flex-1 flex flex-col pt-4">
                <Link to={`/books/${book._id}`} className="block">
                    <h3 className="text-base font-semibold text-ink leading-snug line-clamp-2 group-hover:underline underline-offset-4 decoration-1">
                        {book?.title}
                    </h3>
                </Link>
                {book?.author && <p className="text-sm text-muted mt-1 line-clamp-1">{book.author}</p>}

                <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                    <span className="text-lg font-semibold text-ink tabular-nums">{formatVND(book?.newPrice)}</span>
                    {discount > 0 && (
                        <span className="text-sm line-through text-muted tabular-nums">{formatVND(book.oldPrice)}</span>
                    )}
                </div>
                <p className={`text-xs mt-1 h-4 ${isLowStock ? 'text-Favorite' : 'text-muted'}`}>
                    {isLowStock ? `Chỉ còn ${book.stock} cuốn` : book?.favorites > 0 ? `${book.favorites} người yêu thích` : ''}
                </p>

                <button
                    onClick={() => dispatch(addToCart(book))}
                    disabled={isOutOfStock}
                    className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-ink/20 text-sm font-semibold text-ink transition-all duration-200 hover:bg-ink hover:text-white hover:border-ink active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
                >
                    <FiShoppingCart className="w-4 h-4" />
                    {isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ'}
                </button>
            </div>
        </article>
    )
}

export default BookCard

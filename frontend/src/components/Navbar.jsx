import { Link, NavLink, useLocation } from "react-router-dom";
import { HiOutlineShoppingCart, HiOutlineBell } from "react-icons/hi2";
import { HiOutlineUser, HiOutlineMenu, HiOutlineX } from "react-icons/hi";

import avatarImg from "../assets/avatar.png"
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { useGetUnreadCountQuery } from "../redux/features/notifications/notificationsApi";

const mainNavigation = [
    { name: "Trang chủ", href: "/" },
    { name: "Cửa hàng", href: "/shop" },
    { name: "Tích điểm", href: "/points" },
    { name: "Liên hệ", href: "/contact" },
]

const userNavigation = [
    { name: "Trang cá nhân", href: "/user/dashboard/profile" },
    { name: "Đơn hàng", href: "/user/dashboard/orders" },
    { name: "Yêu thích", href: "/user/dashboard/favorites" },
    { name: "Cài đặt", href: "/user/dashboard/settings" },
    { name: "Giỏ hàng", href: "/cart" },
]

const tierLabel = { diamond: 'Kim Cương', gold: 'Vàng', silver: 'Bạc', bronze: 'Đồng' }

const iconBtn = "relative w-11 h-11 flex items-center justify-center rounded-full text-ink hover:bg-surface transition-colors"
const badge = "absolute top-0.5 right-0.5 bg-primary text-ink text-[11px] font-semibold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center"

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation();

    const cartItems = useSelector((state) => state.cart.cartItems);
    const { currentUser, logoutUser } = useAuth();

    const { data: unreadData } = useGetUnreadCountQuery(currentUser?.email, {
        skip: !currentUser?.email,
        pollingInterval: 30000,
    });
    const unreadCount = unreadData?.unreadCount || 0;

    // Close menus on navigation (reset-during-render, no effect needed)
    const [lastPath, setLastPath] = useState(location.pathname);
    if (lastPath !== location.pathname) {
        setLastPath(location.pathname);
        setIsMenuOpen(false);
        setIsDropdownOpen(false);
    }

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') { setIsMenuOpen(false); setIsDropdownOpen(false); } };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const navLinkClass = ({ isActive }) =>
        `link-draw py-1 text-[15px] font-medium transition-colors ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-ink/10">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
                Bỏ qua đến nội dung
            </a>
            <nav className="max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-12 h-16 flex items-center gap-6" aria-label="Chính">
                <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Tiệm Sách Hư Vô, trang chủ">
                    <span className="w-8 h-8 rounded-md bg-ink text-primary flex items-center justify-center text-sm font-bold">HV</span>
                    <span className="hidden min-[400px]:inline text-lg font-semibold text-ink tracking-tight">Tiệm Sách Hư Vô</span>
                </Link>

                <ul className="hidden md:flex items-center gap-7 mx-auto">
                    {mainNavigation.map((item) => (
                        <li key={item.href}>
                            <NavLink to={item.href} end={item.href === '/'} className={navLinkClass}>
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-1 ml-auto md:ml-0">
                    {currentUser && (
                        <Link to="/notifications" className={iconBtn} aria-label={`Thông báo${unreadCount ? `, ${unreadCount} chưa đọc` : ''}`}>
                            <HiOutlineBell className="size-6" />
                            {unreadCount > 0 && <span className={badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>}
                        </Link>
                    )}

                    <Link to="/cart" className={iconBtn} aria-label={`Giỏ hàng, ${cartItems.length} sản phẩm`}>
                        <HiOutlineShoppingCart className="size-6" />
                        {cartItems.length > 0 && <span className={badge}>{cartItems.length}</span>}
                    </Link>

                    <div className="relative">
                        {currentUser ? (
                            <>
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    aria-expanded={isDropdownOpen}
                                    aria-haspopup="menu"
                                    aria-label="Tài khoản"
                                    className="flex items-center gap-2 min-h-[44px] pl-1 pr-2 rounded-full hover:bg-surface transition-colors"
                                >
                                    <img src={currentUser?.avatar || avatarImg} alt="" className="size-9 rounded-full object-cover" />
                                    <span className="hidden lg:flex flex-col items-start leading-tight">
                                        <span className="text-sm font-medium text-ink">{currentUser?.username || currentUser?.email?.split('@')[0]}</span>
                                        <span className="text-xs text-muted">Hạng {tierLabel[currentUser?.tier] || 'Đồng'}</span>
                                    </span>
                                </button>
                                {isDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 z-30" onClick={() => setIsDropdownOpen(false)} />
                                        <div role="menu" className="absolute right-0 top-14 w-60 bg-white shadow-hover rounded-xl overflow-hidden z-40 border border-ink/10 animate-slideDown">
                                            <p className="px-4 py-3 text-sm text-muted border-b border-ink/10 truncate">{currentUser?.email}</p>
                                            <ul className="py-1">
                                                {userNavigation.map((item) => (
                                                    <li key={item.href}>
                                                        <Link role="menuitem" to={item.href} className="block px-4 py-2.5 text-sm text-ink hover:bg-surface">
                                                            {item.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                                <li className="border-t border-ink/10 mt-1 pt-1">
                                                    <button role="menuitem" onClick={logoutUser} className="w-full text-left px-4 py-2.5 text-sm text-Favorite hover:bg-surface">
                                                        Đăng xuất
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                    </>
                                )}
                            </>
                        ) : (
                            <Link to="/login" className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-ink text-white text-sm font-semibold hover:bg-purple-700 active:scale-[0.98] transition-all">
                                <HiOutlineUser className="size-4" />
                                Đăng nhập
                            </Link>
                        )}
                    </div>

                    <button
                        className={`${iconBtn} md:hidden`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
                    >
                        {isMenuOpen ? <HiOutlineX className="size-6" /> : <HiOutlineMenu className="size-6" />}
                    </button>
                </div>
            </nav>

            {isMenuOpen && (
                <div id="mobile-menu" className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 px-4 py-6 overflow-y-auto">
                    <ul className="space-y-1">
                        {mainNavigation.map((item) => (
                            <li key={item.href}>
                                <NavLink to={item.href} end={item.href === '/'}
                                    className={({ isActive }) => `block py-3 text-2xl font-medium ${isActive ? 'text-ink' : 'text-muted'}`}>
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    {!currentUser && (
                        <Link to="/login" className="btn-primary w-full mt-8">Đăng nhập</Link>
                    )}
                </div>
            )}
        </header>
    )
}

export default Navbar

import React from 'react'
import { useState } from 'react';

import { Link, Outlet, useLocation } from 'react-router-dom';
import { MdOutlineManageHistory, MdDashboard, MdHome, MdShoppingCart, MdEmail } from 'react-icons/md';
import { FiLogOut } from 'react-icons/fi';
import { HiOutlineMenu } from 'react-icons/hi';
import { FaUsers, FaTicketAlt, FaCrown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';



const DashboardLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    // Admin name and role come from the JWT payload (display only; the server checks the token)
    const [adminInfo] = useState(() => {
        try {
            const payload = JSON.parse(atob(localStorage.getItem('token').split('.')[1]));
            return { username: payload.username || 'Admin', role: payload.role || 'admin' };
        } catch {
            return null;
        }
    });
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        alert('Đăng xuất thành công!');
        navigate('/login');
    };

    const isActive = (path) => {
        if (path === '/dashboard') {
            return location.pathname === '/dashboard';
        }
        return location.pathname.includes(path);
    };

    const menuItems = [
        {
            path: '/dashboard',
            icon: <MdDashboard className="h-5 w-5" />,
            label: 'Dashboard',
            description: 'Tổng quan'
        },
        {
            path: '/dashboard/manage-books',
            icon: <MdOutlineManageHistory className="h-5 w-5" />,
            label: 'Quản lý sách',
            description: 'Danh sách & chỉnh sửa'
        },
        {
            path: '/dashboard/manage-orders',
            icon: <MdShoppingCart className="h-5 w-5" />,
            label: 'Quản lý đơn hàng',
            description: 'Đơn hàng & trạng thái'
        },
        {
            path: '/dashboard/manage-users',
            icon: <FaUsers className="h-5 w-5" />,
            label: 'Quản lý người dùng',
            description: 'Người dùng & vai trò'
        },
        {
            path: '/dashboard/manage-coupons',
            icon: <FaTicketAlt className="h-5 w-5" />,
            label: 'Quản lý mã giảm giá',
            description: 'Khuyến mãi & sự kiện'
        },
        {
            path: '/dashboard/manage-forms',
            icon: <MdEmail className="h-5 w-5" />,
            label: 'Quản lý yêu cầu',
            description: 'Liên hệ & yêu cầu sách'
        },
        {
            path: '/dashboard/manage-ranks',
            icon: <FaCrown className="h-5 w-5" />,
            label: 'Quản lý hạng',
            description: 'Hạng thành viên & quyền lợi'
        }
    ];

  const nav = (
    <nav className="flex flex-col px-3 py-4 gap-1" aria-label="Quản trị">
      {menuItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMenuOpen(false)}
            aria-current={active ? 'page' : undefined}
            className={`relative flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm transition-colors ${
              active ? 'bg-surface text-ink font-semibold' : 'text-muted hover:bg-surface hover:text-ink'
            }`}
          >
            {active && <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-primary" />}
            <span className="shrink-0">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  const brand = (
    <Link to="/" className="flex items-center gap-2 h-16 px-5 border-b border-ink/10 shrink-0" aria-label="Về trang chủ cửa hàng">
      <span className="w-8 h-8 rounded-md bg-ink text-primary flex items-center justify-center text-sm font-bold">HV</span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-ink">Tiệm Sách Hư Vô</span>
        <span className="block text-xs text-muted">Quản trị</span>
      </span>
    </Link>
  );

  const current = menuItems.find((i) => isActive(i.path));

  return (
    <section className="flex min-h-screen bg-surface font-primary text-ink">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 shrink-0 bg-white border-r border-ink/10 sticky top-0 h-screen">
        {brand}
        <div className="flex-1 overflow-y-auto">{nav}</div>
        <div className="border-t border-ink/10 p-3">
          <Link to="/" className="flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm text-muted hover:bg-surface hover:text-ink transition-colors">
            <MdHome className="h-5 w-5" />
            Về trang cửa hàng
          </Link>
        </div>
      </aside>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMenuOpen(false)} />
          <aside id="admin-menu" className="relative w-72 max-w-[85%] bg-white h-full flex flex-col">
            {brand}
            <div className="flex-1 overflow-y-auto">{nav}</div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-40 flex items-center h-16 px-4 md:px-8 bg-white border-b border-ink/10">
          <button
            className="md:hidden w-11 h-11 -ml-2 mr-2 flex items-center justify-center rounded-full text-ink hover:bg-surface"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            aria-label="Mở menu quản trị"
          >
            <HiOutlineMenu className="h-6 w-6" />
          </button>

          <p className="text-sm font-medium text-ink truncate">{current?.label || 'Quản trị'}</p>

          <div className="flex items-center ml-auto gap-2">
            <div className="flex items-center gap-2 pl-1 pr-3 min-h-[44px]">
              <span className="h-8 w-8 bg-ink text-white rounded-full flex items-center justify-center font-semibold text-sm">
                {adminInfo?.username?.charAt(0).toUpperCase() || 'A'}
              </span>
              <span className="hidden md:flex flex-col leading-tight">
                <span className="text-sm font-medium text-ink">{adminInfo?.username || 'Admin'}</span>
                <span className="text-xs text-muted">Quản trị viên</span>
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-sm text-Favorite hover:bg-surface transition-colors"
            >
              <FiLogOut className="h-4 w-4" />
              <span className="hidden lg:inline font-medium">Đăng xuất</span>
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8 space-y-6">
          <Outlet/>
        </main>
      </div>
    </section>
  )
}

export default DashboardLayout

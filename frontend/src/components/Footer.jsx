import React from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../utils/categories.jsx'

const shopLinks = [
  { to: '/shop', label: 'Tất cả sách' },
  ...['fiction', 'business', 'children', 'manga'].map(v => ({
    to: `/shop?category=${v}`,
    label: CATEGORIES.find(c => c.value === v).label,
  })),
]

const accountLinks = [
  { to: '/user/dashboard/orders', label: 'Đơn hàng của tôi' },
  { to: '/user/dashboard/favorites', label: 'Sách yêu thích' },
  { to: '/points', label: 'Tích điểm & hạng' },
  { to: '/cart', label: 'Giỏ hàng' },
]

const helpLinks = [
  { to: '/contact', label: 'Gửi yêu cầu hỗ trợ' },
  { to: '/contact', label: 'Đổi / trả hàng' },
  { to: '/contact', label: 'Tìm sách theo yêu cầu' },
]

const Column = ({ title, links }) => (
  <div>
    <h2 className="text-sm font-semibold text-white mb-4">{title}</h2>
    <ul className="space-y-1">
      {links.map(({ to, label }) => (
        <li key={label}>
          <Link to={to} className="link-draw inline-block py-1.5 text-sm text-white/60 hover:text-white transition-colors">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
)

const Footer = () => {
  return (
    <footer className="bg-[#05070a] text-white mt-16">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mb-16">
          <div className="col-span-2 md:col-span-6 space-y-4">
            <p className="text-3xl md:text-4xl font-medium max-w-md" style={{ fontStretch: '110%', letterSpacing: '-0.025em' }}>
              Tiệm Sách Hư Vô
            </p>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              Hiệu sách trực tuyến với {CATEGORIES.length} thể loại, phí giao đồng giá 30.000đ, tích điểm trên mỗi đơn.
            </p>
          </div>
          <div className="md:col-span-2"><Column title="Cửa hàng" links={shopLinks} /></div>
          <div className="md:col-span-2"><Column title="Tài khoản" links={accountLinks} /></div>
          <div className="md:col-span-2"><Column title="Hỗ trợ" links={helpLinks} /></div>
        </div>

        <p className="border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Tiệm Sách Hư Vô
        </p>
      </div>
    </footer>
  )
}

export default Footer

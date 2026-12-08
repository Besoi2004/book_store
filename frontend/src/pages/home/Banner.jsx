import React from 'react'
import bannerImg from '../../assets/banner.png'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { CATEGORIES } from '../../utils/categories.jsx'

const shortcuts = ['fiction', 'business', 'self-help', 'children', 'manga']

const Banner = () => {
    return (
        <section className='hero-enter grid md:grid-cols-12 items-center gap-10 md:gap-8 min-h-[calc(100svh-7rem)] py-10 md:py-0'>
            <div className='md:col-span-6 space-y-7'>
                <p className='text-sm font-medium text-muted'>Hiệu sách trực tuyến · {CATEGORIES.length} thể loại</p>

                <h1 className='text-[2.6rem] leading-[1.05] md:text-6xl lg:text-7xl font-medium text-ink'>
                    Sách cho mọi tủ sách, giao tận cửa nhà bạn
                </h1>

                <p className='text-lg text-muted max-w-md leading-relaxed'>
                    Văn học, kinh doanh, khoa học, truyện tranh. Phí giao đồng giá 30.000đ, mỗi đơn đều được cộng điểm thưởng.
                </p>

                <div className='flex flex-col sm:flex-row gap-3'>
                    <Link to='/shop' className='btn-primary group'>
                        Xem cửa hàng
                        <FiArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-0.5' />
                    </Link>
                    <Link to='/points' className='btn-ghost'>Xem hạng thành viên</Link>
                </div>

                <ul className='flex flex-wrap gap-2 pt-2' aria-label='Thể loại nổi bật'>
                    {shortcuts.map((v) => (
                        <li key={v}>
                            <Link
                                to={`/shop?category=${v}`}
                                className='inline-flex min-h-[44px] items-center px-4 rounded-full bg-surface text-sm text-ink hover:bg-ink hover:text-white transition-colors'
                            >
                                {CATEGORIES.find(c => c.value === v)?.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='md:col-span-6'>
                <Link to='/shop' className='block rounded-2xl bg-surface overflow-hidden group' aria-label='Xem các đầu sách mới'>
                    <img
                        src={bannerImg}
                        alt='Bìa ba đầu sách mới về: I Want a Better Catastrophe, The Mentor Sponsor và một tiểu thuyết'
                        className='w-full aspect-[4/3] object-contain p-8 md:p-12 transition-transform duration-500 group-hover:scale-[1.03]'
                    />
                </Link>
            </div>
        </section>
    )
}

export default Banner

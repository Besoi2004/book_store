import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { useFetchAllRanksQuery } from '../../redux/features/ranks/ranksApi'

const RewardsBanner = () => {
    const { data } = useFetchAllRanksQuery();
    const ranks = [...(data?.data || [])].sort((a, b) => a.minPoints - b.minPoints);

    return (
        <section className="my-16 md:my-24 rounded-2xl bg-ink text-white px-6 py-14 md:px-14 md:py-20" aria-labelledby="rewards-title">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
                <div className="lg:col-span-5 space-y-6">
                    <h2 id="rewards-title" className="text-3xl md:text-5xl font-medium">
                        Mua sách, tích điểm, lên hạng thành viên
                    </h2>
                    <p className="text-white/70 text-lg leading-relaxed max-w-md">
                        Mỗi đơn hàng đã giao cộng điểm vào tài khoản. Hạng càng cao, giá mỗi đơn càng giảm, kèm mã giảm giá riêng cho từng hạng.
                    </p>
                    <Link to="/points" className="btn-primary group">
                        Xem quyền lợi từng hạng
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>

                {ranks.length > 0 && (
                    <ol className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden">
                        {ranks.map((rank) => (
                            <li key={rank._id} className="bg-ink p-5 md:p-6">
                                <p className="text-sm text-white/60">Từ {rank.minPoints.toLocaleString('vi-VN')} điểm</p>
                                <p className="text-xl font-semibold mt-6">{rank.displayName || rank.name}</p>
                                <p className="text-primary text-sm mt-1">
                                    {rank.discountPercent > 0 ? `Giảm ${rank.discountPercent}% mỗi đơn` : 'Hạng khởi đầu'}
                                </p>
                            </li>
                        ))}
                    </ol>
                )}
            </div>
        </section>
    )
}

export default RewardsBanner

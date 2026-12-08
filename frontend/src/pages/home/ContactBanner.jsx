import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const ContactBanner = () => {
    return (
        <section className="py-16 md:py-24 border-t border-ink/10" aria-labelledby="request-title">
            <div className="grid md:grid-cols-12 gap-8 items-end">
                <h2 id="request-title" className="md:col-span-7 text-3xl md:text-5xl font-medium text-ink">
                    Chưa thấy cuốn bạn cần? Gửi tên sách, chúng tôi tìm giúp.
                </h2>
                <div className="md:col-span-5 space-y-6">
                    <p className="text-lg text-muted leading-relaxed">
                        Điền tên sách hoặc tác giả vào form liên hệ, chọn chủ đề "Tìm sách". Khi có phản hồi, bạn nhận thông báo ngay trong tài khoản.
                    </p>
                    <Link to="/contact" className="btn-ghost group">
                        Gửi yêu cầu sách
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default ContactBanner

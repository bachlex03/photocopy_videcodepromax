import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/hero-bg.png"
                        alt="Printing Services Background"
                        className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-black/80 via-brand-navy/60 to-transparent"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-2xl animate-fade-in-up">
                        <span className="inline-block bg-accent-gold text-brand-black px-4 py-1 rounded-full text-sm font-bold mb-4 uppercase tracking-wider">
                            Dịch vụ hàng đầu TP.HCM
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white drop-shadow-sm">
                            In Ấn Sắc Nét <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                                Nâng Tầm Thương Hiệu
                            </span>
                        </h1>
                        <p className="text-xl text-gray-100 mb-8 font-light leading-relaxed drop-shadow-md">
                            Chuyên Photocopy, In Màu, Đóng Sách và Ấn Phẩm Quảng Cáo.
                            Công nghệ in Laser hiện đại, giao hàng nhanh trong ngày.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://zalo.me/0909000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-accent-gold text-brand-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2"
                            >
                                <Phone className="w-5 h-5" />
                                Báo Giá Zalo
                            </a>
                            <Link
                                href="/services"
                                className="backdrop-blur-sm bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-blue transition-all flex items-center justify-center"
                            >
                                Xem Dịch Vụ
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
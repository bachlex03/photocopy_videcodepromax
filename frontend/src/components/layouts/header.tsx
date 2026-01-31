import Link from 'next/link';
import Image from 'next/image';
import { Search, HelpCircle, User, Folder, Heart, ShoppingBag } from 'lucide-react';

const topLinks = [
    { name: 'Về chúng tôi', href: '/about' },
    { name: 'Khách hàng doanh nghiệp', href: '/corporate' },
    { name: 'Thiết kế', href: '/design' },
];

const navigation = [
    { name: 'Khuyến Mãi', href: '/deals', isRed: true },
    { name: 'Danh Thiếp', href: '/products/cards' },
    { name: 'Tờ Rơi & Quảng Cáo', href: '/products/marketing' },
    { name: 'Nhãn Dán & Tem', href: '/products/stickers' },
    { name: 'Bao Bì', href: '/products/packaging' },
    { name: 'Quà Tặng', href: '/products/gifts' },
    { name: 'In Ấn Sự Kiện', href: '/products/events' },
];

export function Header() {
    return (
        <div className="flex flex-col w-full text-sm font-sans">
            {/* 1. Top Bar (Gray Background) */}
            <div className="bg-gray-100 border-b border-gray-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex h-10 items-center justify-between text-xs font-medium text-gray-600">
                        {/* Left: Address & Email */}
                        <div className="flex items-center gap-6">
                            <span>📍 123 Đường Nguyễn Văn Cừ, Quận 5, TP.HCM</span>
                            <a href="mailto:lienhe@videcode.vn" className="hover:text-brand-blue transition-colors">
                                ✉️ lienhe@videcode.vn
                            </a>
                        </div>

                        {/* Right: Hotline */}
                        <div>
                            <a href="tel:0909000000" className="hover:text-brand-blue transition-colors font-bold">
                                📞 Hotline: 0909 000 000
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Main Header (Logo, Search, Icons) */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center gap-8">

                        {/* Logo */}
                        <Link href="/" className="flex-shrink-0">
                            <div className="relative h-10 w-48">
                                <Image
                                    src="/hoangdung-logo.svg"
                                    alt="Hoàng Dũng Photocopy"
                                    fill
                                    className="object-contain object-left"
                                    priority
                                />
                            </div>
                        </Link>

                        {/* Search Bar (Wide) */}
                        <div className="flex-grow max-w-2xl relative">
                            <input
                                type="text"
                                placeholder="Tìm kiếm sản phẩm..."
                                className="w-full h-12 pl-4 pr-12 rounded-full border border-gray-300 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all placeholder:italic text-gray-700"
                            />
                            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-navy hover:text-brand-blue">
                                <Search className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Action Icons (Removed) */}
                        <div className="flex items-center gap-6 ml-auto">
                            <a
                                href="https://zalo.me/0909000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden md:flex bg-accent-gold text-brand-black px-6 py-2.5 rounded-full font-bold text-sm shadow-sm hover:brightness-105 transition-all items-center gap-2"
                            >
                                <span>Chat Zalo</span>
                            </a>
                        </div>

                    </div>
                </div>

                {/* 3. Navigation Bar (Categories) */}
                <div className="border-t border-gray-100 hidden lg:block">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <nav className="flex items-center justify-between h-12">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`text-sm font-medium hover:text-brand-blue transition-colors relative group py-3
                    ${item.isRed ? 'text-accent-red font-bold' : 'text-brand-navy'}`}
                                >
                                    {item.name}
                                    {/* Underline Effect */}
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>
        </div>
    );
}

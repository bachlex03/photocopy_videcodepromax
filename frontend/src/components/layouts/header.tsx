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
                            <span>📍 Số 68A, đường 30/4, P. Cao Lãnh, Đồng Tháp</span>
                            <a href="mailto:photocopyhoangdung1974@gmail.com" className="hover:text-brand-blue transition-colors">
                                ✉️ photocopyhoangdung1974@gmail.com
                            </a>
                        </div>

                        {/* Right: Hotline */}
                        <div>
                            <a href="tel:0983959195" className="hover:text-brand-blue transition-colors font-bold">
                                📞 Zalo: 0983959195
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
                    </div>
                </div>


            </header>
        </div>
    );
}

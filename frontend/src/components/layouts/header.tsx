import Link from 'next/link';
import Image from 'next/image';

const navigation = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Dịch vụ', href: '/services' },
    { name: 'Sản phẩm', href: '/products' },
    { name: 'Giới thiệu', href: '/about' },
];

export function Header() {
    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">

        </header>
    );
}

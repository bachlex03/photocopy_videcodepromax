import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-50 border-black/5 border-b bg-white">
      <div
        style={{ height: "var(--header-height)" }}
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 md:px-12"
      >
        {/* Logo Section */}
        <div className="flex items-center gap-16 lg:gap-20">
          <Link href="/" className="group shrink-0">
            <div className="relative h-12 w-44 md:h-14 md:w-56">
              <Image
                src="/hoangdung-logo.svg"
                alt="Hoàng Dũng Photocopy"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 font-bold text-[#111111]/60 text-[13px] uppercase tracking-widest lg:flex xl:gap-12">
            <Link href="#">Trang chủ</Link>
            <Link href="#">Dịch vụ</Link>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="flex w-64 items-center rounded-full bg-[#f3f6f9] px-5 lg:w-96">
            <Search
              className="h-5 w-5 shrink-0 text-[#5e6d85]"
              strokeWidth={2.5}
            />
            \
            <input
              type="text"
              placeholder="Tìm kiếm dịch vụ..."
              className="w-full border-none bg-transparent py-3.5 pl-3 font-medium text-[#111111] text-[15px] outline-none placeholder:text-[#5e6d85]/60"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

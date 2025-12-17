import React from 'react';

const Navbar: React.FC = () => {
    return (
        <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-[#f3ece7] dark:border-white/10">
            <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="size-10 flex items-center justify-center rounded-xl bg-primary text-white">
                        <span className="material-symbols-outlined text-2xl">local_offer</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-[#1b130d] dark:text-white">VoucherHunt</h1>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Trang chủ</a>
                    <a href="#" className="text-sm font-bold text-primary">Danh mục</a>
                    <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Top Deals</a>
                    <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Blog</a>
                </nav>

                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <input
                            type="text"
                            placeholder="Tìm kiếm voucher..."
                            className="h-10 pl-10 pr-4 rounded-full bg-white dark:bg-white/5 border border-transparent focus:border-primary focus:ring-0 text-sm w-[240px] transition-all outline-none"
                        />
                        <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-[20px]">search</span>
                    </div>
                    <button className="h-10 px-6 rounded-full bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-transform active:scale-95 shadow-lg shadow-primary/20">
                        Đăng nhập
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;

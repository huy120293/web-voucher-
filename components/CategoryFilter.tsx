import React from 'react';

const CategoryFilter: React.FC = () => {
    return (
        <section className="w-full max-w-[1200px] px-6 pb-8 sticky top-[73px] z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl py-4 -mx-6 md:mx-0 border-b border-transparent md:border-none">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 border border-primary transition-transform hover:scale-105">
                    Tất cả
                </button>
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-[#1b130d] dark:text-white text-sm font-medium border border-[#f3ece7] dark:border-white/10 transition-colors flex items-center gap-2 group">
                    <span className="w-2 h-2 rounded-full bg-[#ee4d2d] group-hover:scale-125 transition-transform"></span> Shopee
                </button>
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-[#1b130d] dark:text-white text-sm font-medium border border-[#f3ece7] dark:border-white/10 transition-colors flex items-center gap-2 group">
                    <span className="w-2 h-2 rounded-full bg-[#0f146d] group-hover:scale-125 transition-transform"></span> Lazada
                </button>
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-[#1b130d] dark:text-white text-sm font-medium border border-[#f3ece7] dark:border-white/10 transition-colors flex items-center gap-2 group">
                    <span className="w-2 h-2 rounded-full bg-[#000000] dark:bg-white group-hover:scale-125 transition-transform"></span> TikTok Shop
                </button>
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-[#1b130d] dark:text-white text-sm font-medium border border-[#f3ece7] dark:border-white/10 transition-colors flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-[18px]">restaurant</span> Đồ ăn & Uống
                </button>
                <button className="snap-start shrink-0 h-10 px-5 rounded-full bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-[#1b130d] dark:text-white text-sm font-medium border border-[#f3ece7] dark:border-white/10 transition-colors flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-[18px]">flight</span> Du lịch
                </button>
            </div>
        </section>
    );
};

export default CategoryFilter;

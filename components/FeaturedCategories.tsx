import React from 'react';
import { Category } from '../types';

const categories: Category[] = [
    { id: '1', name: 'Thời Trang', count: '1.2k Voucher', icon: 'shopping_bag', colorClass: 'bg-orange-50 dark:bg-orange-900/20', iconColorClass: 'text-primary' },
    { id: '2', name: 'Điện Tử', count: '850 Voucher', icon: 'devices', colorClass: 'bg-blue-50 dark:bg-blue-900/20', iconColorClass: 'text-blue-500' },
    { id: '3', name: 'Ẩm Thực', count: '2.4k Voucher', icon: 'local_dining', colorClass: 'bg-red-50 dark:bg-red-900/20', iconColorClass: 'text-red-500' },
    { id: '4', name: 'Làm Đẹp', count: '900+ Voucher', icon: 'spa', colorClass: 'bg-purple-50 dark:bg-purple-900/20', iconColorClass: 'text-purple-500' },
];

const FeaturedCategories: React.FC = () => {
    return (
        <section className="w-full max-w-[1200px] px-6 mb-12">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-tight">Danh Mục Nổi Bật</h2>
                <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    Xem tất cả <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat) => (
                    <a key={cat.id} href="#" className="group relative flex flex-col items-center justify-center gap-4 p-6 rounded-2xl bg-white dark:bg-white/5 border border-[#f3ece7] dark:border-white/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                        <div className={`w-16 h-16 rounded-full ${cat.colorClass} flex items-center justify-center ${cat.iconColorClass} group-hover:scale-110 transition-transform duration-300`}>
                            <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                        </div>
                        <div className="text-center">
                            <h3 className="font-bold text-lg mb-1">{cat.name}</h3>
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-md">{cat.count}</span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCategories;

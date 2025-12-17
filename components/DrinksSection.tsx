import React from 'react';
import { DrinkDeal } from '../types';

const deals: DrinkDeal[] = [
    {
        id: '1',
        brandName: 'Highlands Coffee',
        logo: <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuATo8-U2HxupdKWT9jwyxcSLzAvwKFWgoT3NTBhl490yDh0cSN2a6jyG_QBCaUtLQE0-PG6611n4qEDXJ4JEJ69NwL4tKBM8s9jgxC3Ah5fv_arwdqPg8revkhMtr9YiA1vMBgS-VhEUvayqZEtwg1Mt3jIaL3GIsofeYgcrmr7RVQzEkNM9BlH0RSgDB2_5pe5PR9UwWaK8X3DNd8D7OhzuomEHJ1rkwId9og6TXT9_dmDSjT7s3gvjNNN1-P_-XpGIhSbOoETSDs" alt="Highlands" className="w-full h-full object-contain rounded-full" />,
        verified: true,
        dealTitle: 'Giảm 20k',
        dealDesc: 'Cho đơn từ 100k. Áp dụng toàn quốc.',
        tag: 'Verified',
        tagColor: 'bg-green-500'
    },
    {
        id: '2',
        brandName: 'The Coffee House',
        logo: <span className="material-symbols-outlined text-orange-500">coffee</span>,
        verified: true,
        dealTitle: 'Mua 2 Tặng 1',
        dealDesc: 'Áp dụng dòng Trà Size L.',
        tag: 'Verified',
        tagColor: 'bg-green-500'
    },
    {
        id: '3',
        brandName: 'Phúc Long',
        logo: <span className="material-symbols-outlined text-green-700">eco</span>,
        verified: false,
        dealTitle: 'Giảm 15%',
        dealDesc: 'Tối đa 30k. Áp dụng App.',
        tag: 'Hết hạn sớm',
        tagColor: 'bg-gray-400'
    }
];

const DrinksSection: React.FC = () => {
    return (
        <section className="w-full max-w-[1200px] px-6 mb-16">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">local_cafe</span>
                </div>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#1b130d] dark:text-white">Voucher Đồ Uống & Ăn Vặt</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Highlands, The Coffee House, Phúc Long...</p>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {deals.map((deal) => (
                    <div key={deal.id} className="group relative flex flex-col p-4 bg-white dark:bg-white/5 rounded-2xl border border-[#f3ece7] dark:border-white/10 hover:border-primary transition-all cursor-pointer">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-white border border-gray-100 p-1 shrink-0 flex items-center justify-center">
                                {deal.logo}
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">{deal.brandName}</h4>
                                <span className={`text-[10px] font-bold text-white ${deal.tagColor} px-1.5 py-0.5 rounded`}>{deal.tag}</span>
                            </div>
                        </div>
                        <div className="mb-4">
                            <p className="text-2xl font-black text-primary mb-1">{deal.dealTitle}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{deal.dealDesc}</p>
                        </div>
                        <button className="w-full py-2.5 rounded-xl bg-background-light dark:bg-white/10 group-hover:bg-primary group-hover:text-white font-bold text-sm transition-colors mt-auto">
                            Lấy Mã Ngay
                        </button>
                    </div>
                ))}

                {/* More Card */}
                <a href="#" className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-2xl border border-dashed border-primary/30 hover:bg-primary/10 transition-colors text-center cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                        <span className="material-symbols-outlined">add</span>
                    </div>
                    <p className="font-bold text-primary">Xem thêm 42+<br />Thương hiệu khác</p>
                </a>
            </div>
        </section>
    );
};

export default DrinksSection;

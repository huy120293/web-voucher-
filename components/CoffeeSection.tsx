import React, { useState } from 'react';
import { vouchers } from '../data';
import { AffiliateVoucher } from '../types';

const CoffeeSection: React.FC = () => {
    // State để quản lý hiệu ứng copy cho từng voucher
    const [copiedId, setCopiedId] = useState<string | null>(null);

    // Chỉ lấy voucher danh mục coffee
    const coffeeDeals = vouchers.filter(v => v.category === 'coffee');

    const handleGetCode = (id: string, code: string, link: string) => {
        // 1. Mở link affiliate ngay lập tức (Quan trọng)
        window.open(link, '_blank');

        // 2. Sao chép mã vào clipboard
        navigator.clipboard.writeText(code);
        
        // 3. Hiển thị thông báo trạng thái
        setCopiedId(id);
        
        // Reset trạng thái sau 3 giây
        setTimeout(() => {
            setCopiedId(null);
        }, 3000);
    };

    return (
        <section className="w-full max-w-[1200px] px-6 mb-16 relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#6f4e37]/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#6f4e37] flex items-center justify-center text-white shadow-lg shadow-[#6f4e37]/20">
                        <span className="material-symbols-outlined text-2xl">coffee</span>
                    </div>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#3e2723] dark:text-white">
                            Săn Deal Cà Phê
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                            Voucher độc quyền từ Highlands, Trung Nguyên, Starbucks...
                        </p>
                    </div>
                </div>
                <button className="px-5 py-2.5 rounded-xl border border-[#6f4e37]/20 text-[#6f4e37] dark:text-[#d7ccc8] dark:border-[#d7ccc8]/20 font-bold text-sm hover:bg-[#6f4e37]/5 transition-colors flex items-center gap-2 w-fit">
                    Xem tất cả <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {coffeeDeals.map((deal) => (
                    <div key={deal.id} className="group flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-[#f3ece7] dark:border-white/10 overflow-hidden hover:shadow-xl hover:shadow-[#6f4e37]/10 transition-all duration-300 hover:-translate-y-1">
                        {/* Image Area */}
                        <div 
                            className="relative h-48 overflow-hidden cursor-pointer"
                            onClick={() => handleGetCode(deal.id, deal.voucherCode, deal.affiliateLink)}
                        >
                            <img 
                                src={deal.image} 
                                alt={deal.title} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                            
                            {/* Platform Badge */}
                            <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm flex items-center gap-1 ${
                                deal.platform === 'Shopee' ? 'bg-[#ee4d2d]' : 'bg-[#0f146d]'
                            }`}>
                                {deal.platform === 'Shopee' ? 'S' : 'L'} • {deal.platform}
                            </div>

                            {/* Discount Badge */}
                            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-lg">
                                <span className="text-[#d32f2f] font-black text-sm">{deal.discount}</span>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="p-5 flex flex-col flex-1">
                            <div className="mb-1 flex items-center gap-2">
                                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-[10px] font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wide">
                                    {deal.brandName}
                                </span>
                                {deal.expiry && (
                                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[10px]">schedule</span> {deal.expiry}
                                    </span>
                                )}
                            </div>
                            
                            <h3 
                                className="font-bold text-[#1b130d] dark:text-white mb-2 line-clamp-2 min-h-[48px] cursor-pointer hover:text-[#6f4e37] transition-colors" 
                                title={deal.title}
                                onClick={() => handleGetCode(deal.id, deal.voucherCode, deal.affiliateLink)}
                            >
                                {deal.title}
                            </h3>
                            
                            {deal.minSpend && (
                                <p className="text-sm text-gray-500 mb-4">{deal.minSpend}</p>
                            )}

                            {/* Actions */}
                            <div className="mt-auto pt-4">
                                <button 
                                    onClick={() => handleGetCode(deal.id, deal.voucherCode, deal.affiliateLink)}
                                    className={`w-full h-12 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 ${
                                        copiedId === deal.id 
                                        ? 'bg-green-500 text-white shadow-green-500/25' 
                                        : 'bg-[#6f4e37] hover:bg-[#5d4037] text-white shadow-[#6f4e37]/25'
                                    }`}
                                >
                                    {copiedId === deal.id ? (
                                        <>
                                            <span className="material-symbols-outlined text-xl">check_circle</span> 
                                            Đã chép & Đang mở sàn...
                                        </>
                                    ) : (
                                        <>
                                            Lấy Mã Ngay <span className="material-symbols-outlined text-xl">open_in_new</span>
                                        </>
                                    )}
                                </button>
                                <p className="text-[10px] text-center text-gray-400 mt-2">
                                    *Tự động mở App & copy mã
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CoffeeSection;
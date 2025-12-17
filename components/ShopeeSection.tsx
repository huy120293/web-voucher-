import React, { useState } from 'react';
import { PlatformDeal } from '../types';

const deals: PlatformDeal[] = [
    {
        id: '1',
        category: 'Điện Tử & Công Nghệ',
        title: 'Giảm 10% Tối Đa 500K',
        expiry: '30/11',
        code: 'ELTECH500',
        bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDavdeYdSfxz7wff9Hz9C_JZ80JAXy5HCTQzte7njZaOAtjbrVXYVGAlmDclZeViZb1ZZJG03kiyJ4tYYaDPfKMwpMWyC9QwQtKKJxR6d6aW073j--IRTEWJEVXfCgNruhrB7kuZOIiLxfbP5msPeQVVBKsUUpSBZwgM1vwotoiczdlfqwKlaPjJeZDg3cEzVQVmqVjmbFvmE0z459iuV-nEGxHY489lUweEv-2E6bc3PEsWJxRlyv73pxGv9S3LfykjTIuWFk6xso',
        platform: 'Shopee',
        tag: 'Shopee Mall',
        tagColor: 'bg-[#ee4d2d]',
        minSpend: 'Đơn tối thiểu 2tr',
        affiliateLink: 'https://shopee.vn/search?keyword=dien%20tu'
    },
    {
        id: '2',
        category: 'Sắc Đẹp',
        title: 'Hoàn 15% Xu',
        expiry: '24h tới',
        code: 'BEAUTY15',
        bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuUKzu74vaZuZXzY54GUcT5gsCaJ9kqFn5-bDEC0dZ2lflSk_J_IHQpaDH1I9V6kWHQ_zNGwktkKl2tW2yZgcinvTz7X3adRqgRIqmqYoYKOq49LuxOMyTqfik5dVptx5-OulvuzIoBNHVkpA0i96PIrTq1YKIGv_r0rqFcb0Mvnsm9VbSCM-0LMMmhNtQJ78-PS-5mHaXLEXL4n7OsonBPkVBL6yoUPeK4qq2P6vY0D4XjYoNbp2ibTfw_R0FYsLF7ce5Ns2jwiY',
        platform: 'Shopee',
        tag: 'Yêu Thích+',
        tagColor: 'bg-[#ee4d2d]',
        minSpend: 'Đơn tối thiểu 150k',
        affiliateLink: 'https://shopee.vn/search?keyword=my%20pham'
    },
    {
        id: '3',
        category: 'Bách Hóa Online',
        title: 'Giảm 25k',
        expiry: '15/11',
        code: 'GROCERY25',
        bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYNymuR463YnjmGI6ycejAnXXlFoLQJ8Se2n7uGxE8vuRmnyYOWIbA0ovU_8cHdg2_5hHblt2VZ9cBAhaw4GhDZqz7Bvv2IJusGh06He6LGkkGNeOS-UbJBzi4PhCrdXYDctvKiAtgzdvmfPwiOLBjTW4hWMoDePUWP4NZsw-g27pznM5ZJBw02yXEc0FnYujjxonOCbzKrXXtW6njGXrkxDrWhwnA2jKnhvK_k1j_NsqPl2TS_oHBLMNsY2G-e4UaesXbQrKpCvg',
        platform: 'Shopee',
        tag: 'Freeship',
        tagColor: 'bg-[#ee4d2d]',
        minSpend: 'Đơn tối thiểu 99k',
        affiliateLink: 'https://shopee.vn/search?keyword=bach%20hoa'
    }
] as any;

const ShopeeSection: React.FC = () => {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleGetCode = (id: string, code: string, link: string) => {
        // 1. Open affiliate link
        window.open(link, '_blank');
        // 2. Copy code
        navigator.clipboard.writeText(code);
        // 3. Set visual state
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 3000);
    }

    return (
        <section className="w-full max-w-[1200px] px-6 mb-12">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#ee4d2d] flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">shopping_bag</span>
                </div>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#1b130d] dark:text-white">Hot Deal Shopee</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Săn mã freeship và hoàn xu ngay</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {deals.map((deal: any) => (
                    <div 
                        key={deal.id} 
                        className="flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-[#f3ece7] dark:border-white/10 overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
                        onClick={() => handleGetCode(deal.id, deal.code, deal.affiliateLink)}
                    >
                        <div className="relative h-32 bg-gray-100 dark:bg-white/10 flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('${deal.bgImage}')` }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-3 left-4 text-white">
                                <p className="text-xs font-medium opacity-90">{deal.category}</p>
                                <p className="font-bold text-lg">{deal.title}</p>
                            </div>
                            <div className={`absolute top-3 right-3 ${deal.tagColor} text-white text-xs font-bold px-2 py-1 rounded`}>{deal.tag}</div>
                        </div>
                        <div className="p-4 flex flex-col gap-3 flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-[#1b130d] dark:text-white line-clamp-2">Voucher {deal.category}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{deal.minSpend} • HSD: {deal.expiry}</p>
                                </div>
                            </div>
                            <div className="mt-auto pt-3 border-t border-dashed border-gray-200 dark:border-white/10 flex items-center justify-between gap-3">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Mã Code</span>
                                    <span className="font-mono text-sm font-bold text-[#1b130d] dark:text-white">{deal.code}</span>
                                </div>
                                <button 
                                    className={`h-9 px-4 text-sm font-bold rounded-lg transition-colors flex items-center gap-1 active:scale-95 ${
                                        copiedId === deal.id 
                                        ? 'bg-green-500 text-white' 
                                        : 'bg-[#ee4d2d]/10 hover:bg-[#ee4d2d]/20 text-[#ee4d2d]'
                                    }`}
                                >
                                    {copiedId === deal.id ? (
                                        <>
                                            <span className="material-symbols-outlined text-base">check</span> Đã chép
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-symbols-outlined text-base">content_copy</span> Lấy Mã
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ShopeeSection;
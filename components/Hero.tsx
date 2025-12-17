import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="w-full max-w-[1200px] px-6 py-12 md:py-16">
            <div className="relative overflow-hidden rounded-3xl bg-background-dark dark:bg-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16">
                {/* Abstract Pattern Background */}
                <div
                    className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #ee7c2b 0%, transparent 50%)' }}
                ></div>

                <div className="flex flex-col gap-6 z-10 flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 w-fit border border-white/10">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        <span className="text-xs font-medium text-white/80">Cập nhật 5 phút trước</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1]">
                        Kho Voucher <span className="text-primary">Khổng Lồ</span><br />Cho Affiliate
                    </h2>
                    <p className="text-white/70 text-lg max-w-lg">
                        Tìm kiếm mã giảm giá Shopee, Lazada, TikTok Shop và hàng ngàn deal ăn uống để tối ưu hoa hồng của bạn ngay hôm nay.
                    </p>

                    {/* Main Search Bar */}
                    <div className="relative w-full max-w-lg mt-2 group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-gray-500">search</span>
                        </div>
                        <input
                            type="text"
                            placeholder="Tìm theo tên shop, ngành hàng..."
                            className="block w-full h-14 pl-12 pr-32 rounded-2xl border-none ring-4 ring-white/10 focus:ring-primary/50 bg-white text-gray-900 placeholder:text-gray-400 shadow-xl outline-none"
                        />
                        <button className="absolute right-2 top-2 h-10 px-6 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-bold transition-colors">
                            Tìm Kiếm
                        </button>
                    </div>
                </div>

                <div className="flex-1 w-full flex justify-center md:justify-end z-10">
                    <div className="relative w-full max-w-sm aspect-square bg-white/5 rounded-2xl p-6 backdrop-blur-sm border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 group">
                        {/* Simulated Voucher Card Stack */}
                        <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg rotate-12 z-20 group-hover:rotate-6 transition-transform">
                            -50%
                        </div>
                        <div
                            className="h-full w-full bg-cover bg-center rounded-xl shadow-inner"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDsJRV7tZqLrko_AC8PzYDa40TCr3ccp7S5s6koSpj6Pa_LYTjw6gypMEhIwJ5ScyvYF9iq36Bc7rMn-3DaBossdUfgIMmwkECn-dwmauWwauxZBBalEv9AKM5TL2eU8wEEDnreqe2r6bqZDSAc67HANL-Peba9pP7reyKCykcd8_mehsO5cuNrNXNDKhm2PpPE6d5nxk3nV-uT9U10pPvNDOUxH8UDWNBPqA3DOM3bGd_0EnW8160zFqZz1Ts2Ak8EWarokKKVcg4')" }}
                        ></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

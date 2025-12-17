import React from 'react';

const Newsletter: React.FC = () => {
    return (
        <section className="w-full max-w-[1200px] px-6 mb-20">
            <div className="relative rounded-3xl overflow-hidden bg-background-dark dark:bg-white/5 px-6 py-12 md:px-16 md:py-16 text-center">
                {/* Decorative Circles */}
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 max-w-2xl mx-auto flex flex-col gap-6 items-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary rotate-6 flex items-center justify-center text-white mb-2 shadow-xl shadow-primary/30">
                        <span className="material-symbols-outlined text-4xl">mark_email_unread</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white">Đừng Bỏ Lỡ Deal Hời!</h2>
                    <p className="text-white/70 text-lg">
                        Đăng ký nhận bản tin để nhận thông báo ngay khi có mã giảm giá độc quyền từ các sàn thương mại điện tử.
                    </p>
                    <form className="w-full max-w-md flex flex-col sm:flex-row gap-3 mt-4" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Nhập email của bạn..."
                            className="flex-1 h-12 rounded-xl border-none px-4 focus:ring-2 focus:ring-primary bg-white/90 placeholder:text-gray-500 text-gray-900 outline-none"
                        />
                        <button type="submit" className="h-12 px-8 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 active:scale-95">
                            Đăng Ký
                        </button>
                    </form>
                    <p className="text-xs text-white/40">Chúng tôi cam kết không spam. Hủy đăng ký bất cứ lúc nào.</p>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

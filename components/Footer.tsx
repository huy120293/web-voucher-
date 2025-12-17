import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full bg-white dark:bg-white/5 border-t border-[#f3ece7] dark:border-white/10 pt-12 pb-8">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="size-8 flex items-center justify-center rounded-lg bg-primary text-white">
                                <span className="material-symbols-outlined text-lg">local_offer</span>
                            </div>
                            <h2 className="text-lg font-bold text-[#1b130d] dark:text-white">VoucherHunt</h2>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                            Cộng đồng chia sẻ mã giảm giá và tin khuyến mãi mua sắm online lớn nhất Việt Nam.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-[#1b130d] dark:text-white mb-4">Về Chúng Tôi</h3>
                        <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Giới thiệu</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Liên hệ</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Tuyển dụng</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-[#1b130d] dark:text-white mb-4">Hỗ Trợ</h3>
                        <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Điều khoản sử dụng</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Câu hỏi thường gặp</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-[#1b130d] dark:text-white mb-4">Theo Dõi</h3>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-gray-600 dark:text-gray-300">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-gray-600 dark:text-gray-300">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-[#f3ece7] dark:border-white/10 pt-8 text-center text-sm text-gray-400">
                    © 2023 VoucherHunt. All rights reserved. Designed with passion.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

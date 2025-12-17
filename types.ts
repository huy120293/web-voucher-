import React from 'react';

// Cấu trúc dữ liệu chuẩn cho Affiliate
export interface AffiliateVoucher {
    id: string;
    platform: 'Shopee' | 'Lazada';
    voucherCode: string;
    affiliateLink: string;
    category: 'coffee' | 'tech' | 'fashion' | 'beauty' | 'other';
    discount: string;
    title: string; // Tên sản phẩm hoặc tên chiến dịch
    image: string;
    minSpend?: string;
    brandName?: string;
    expiry?: string;
}

// Giữ lại các type cũ nếu cần tương thích ngược hoặc cho các section chưa migrate
export interface Category {
    id: string;
    name: string;
    icon: string;
    count: string;
    colorClass: string;
    iconColorClass: string;
}

export interface PlatformDeal {
    id: string;
    category: string;
    title: string;
    discount: string;
    minSpend: string;
    expiry: string;
    code: string;
    bgImage: string;
    platform: 'Shopee' | 'Lazada' | 'TikTok';
    tag?: string;
    tagColor?: string;
    affiliateLink?: string; // Added field
}

export interface DrinkDeal {
    id: string;
    brandName: string;
    logo: React.ReactNode;
    verified: boolean;
    dealTitle: string;
    dealDesc: string;
    tag: string;
    tagColor: string;
}
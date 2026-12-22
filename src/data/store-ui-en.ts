export type StoreLang = 'ko' | 'en';

export interface TranslatedBoardPost {
  title: string;
  content: string;
  author_name?: string;
  reply_content?: string | null;
  product_name?: string;
  comments?: Record<string, { author_name: string; content: string }>;
}

export const EN_BOARD_POSTS: Record<string, TranslatedBoardPost> = {
  'post-1': {
    title: '[Notice] MAMA COOK Membership & Daily Fresh Menu Guide',
    content:
      "Welcome to MAMA COOK — Your Home-Style Banchan Shop!\n\n1) Every morning, we freshly prepare 200–300 side dishes in open kitchens.\n2) First-time member signup: Receive seasonal menu updates & secret coupon texts.\n3) Franchise & bulk order consultation: 1544-3028\n\nThank you for letting us bring healthy, home-style meals to your table.",
    author_name: 'MAMA COOK HQ',
  },
  'post-2': {
    title: 'Seasonal Namul, Soups & Stews Fresh Packing Notice',
    content:
      'Seasonal namul, braised dishes, spicy beef soup (Yukgaejang), and pork kimchi stew made with verified farm-sourced ingredients are cooked fresh every morning. For bulk orders or franchise inquiries, please leave a post in the 1:1 Inquiry tab below!',
    author_name: 'MAMA COOK HQ',
  },
  'post-3': {
    title: 'Can I pre-order Japchae, Pork Bulgogi & Jeon sets for a family gathering?',
    content:
      'I would like to place a group order of japchae, semi-prepared spicy pork bulgogi, and assorted pancakes for next weekend. Could we coordinate pickup time?',
    author_name: 'Minjae Park',
    reply_content:
      'Hello Minjae! Yes, group pre-orders are available and will be prepared fresh right before your pickup time. We sent detailed instructions to the phone number you provided. Thank you!',
  },
  'post-4': {
    title: 'Inquiry about franchise procedures and startup costs',
    content:
      'I am considering opening a MAMA COOK store in a residential neighborhood. Could I receive information about Central Culinary Center support and estimated startup costs?',
    author_name: 'Seoyoon Lee',
  },
  'post-free-1': {
    title: 'Easy ways to enjoy MAMA COOK Hanwoo beef bone broth!',
    content:
      'Add rice cakes, dumplings, and chopped green onions to the beef bone broth for an instant hearty soup! Using half a pack as a base for kimchi stew also doubles the depth of flavor.',
    author_name: 'Jiseo Yoon (VIP)',
    reply_content:
      'Thank you for the wonderful tip, Jiseo! Using it as a kimchi stew base is a fantastic recommendation :)',
    comments: {
      'cmt-1': {
        author_name: 'Hyuna Song',
        content: 'I tried simmering it with dried cabbage greens last week — so rich and delicious!',
      },
      'cmt-2': {
        author_name: 'MAMA COOK HQ',
        content: 'Thank you both for your love and support! We will keep preparing wholesome dishes every day 😊',
      },
    },
  },
  'post-free-2': {
    title: 'Best weeknight combo: Spicy Pork Bulgogi + Namul Trio!',
    content:
      'Ten minutes in the skillet for the semi-prepared pork bulgogi plus the seasonal namul trio made my family feel like we were dining out!',
    author_name: 'Taemin Kang',
    comments: {
      'cmt-3': {
        author_name: 'Yura Choi',
        content: 'I will definitely grab the pork bulgogi and japchae on my way home tonight!',
      },
    },
  },
  'post-rev-1': {
    title: 'Rich, hearty, and packed with beef — Yukgaejang!',
    content:
      'Cooking fresh in open kitchens every morning really shows in the taste. Clean, deep broth — definitely reordering!',
    author_name: 'Haeun Kim',
    product_name: 'Spicy Beef Soup — Yukgaejang (600g)',
    reply_content:
      'Thank you for your warm review, Haeun! We will continue cooking with care.',
    comments: {
      'cmt-4': {
        author_name: 'Harin Lee',
        content: 'Looks amazing in the photo — I picked one up right away!',
      },
    },
  },
  'post-rev-2': {
    title: 'Mild, fresh, and healthy seasonal namul trio',
    content:
      'Both adults and kids loved these! Perfect everyday side dishes for family dinners.',
    author_name: 'Minho Jung',
    product_name: 'Seasonal Namul Trio Set',
  },
};

export interface TranslatedPopup {
  badge: string;
  title: string;
  content: string;
  button_text: string;
}

export const EN_POPUPS: Record<string, TranslatedPopup> = {
  'pop-1': {
    badge: 'Member Welcome Offer',
    title: 'Sign up as a MAMA COOK member and get a welcome discount coupon!',
    content:
      'From Nature to Table — Home-Style Banchan Shop MAMA COOK!\nRegister now to receive seasonal menu alerts and member-only coupons.',
    button_text: "Explore Today's Menu",
  },
  'pop-2': {
    badge: 'Franchise Inquiry',
    title: 'Partner with MAMA COOK · Franchise Line 1544-3028',
    content:
      'Direct ingredient pricing, transparent costs, and 100% shared flagship know-how!\nReach out anytime to learn about opening a MAMA COOK store.',
    button_text: 'Visit News & Inquiry',
  },
};

export const STORE_UI_TEXT = {
  ko: {
    logoTagline: '반찬 담아가는 곳',
    signIn: '로그인',
    signUp: '회원가입',
    editProfile: '정보수정',
    logout: '로그아웃',
    loggedOutToast: '로그아웃되었습니다.',
    adminBtn: '스토어 관리실',
    setupBtn: '셋업',
    setupClose: '셋업 접기',
    bag: 'BAG',
    heroCouponBtn: '단골 쿠폰 받기',
    allCategory: '전체',
    searchPlaceholder: '상품명, 설명, 키워드 검색...',
    clearSearch: '검색어 지우기',
    inStockOnly: '품절 제외',
    itemCount: (n: number) => `${n}개 상품`,
    sortRecommended: '추천순',
    sortPriceAsc: '낮은가격순',
    sortDiscountDesc: '할인율순',
    noProductsTitle: '검색 · 필터 조건에 맞는 상품이 없습니다.',
    noProductsDesc: '다른 검색어를 입력하시거나 필터를 초기화해 전체 상품을 둘러보세요.',
    resetFilterBtn: '전체 상품 다시 보기',
    addToCart: '장바구니',
    buyNow: '바로구매',
    buyNowLong: '바로 구매하기',
    soldOut: '품절',
    soldOutLong: '일시품절',
    soldOutToast: '현재 일시 품절된 상품입니다.',
    addedToCart: (name: string) => `🛒 [${name}] 장바구니에 담겼습니다.`,
    cartTitle: (n: number) => `장바구니 (${n})`,
    cartEmptyTitle: '장바구니가 비어 있습니다.',
    cartEmptyDesc: '마음에 드는 상품을 담아 한 번에 주문해 보세요!',
    cartTotalLabel: '총 결제 예정 금액',
    cartCheckoutBtn: (n: number) => `총 ${n}개 상품 한 번에 주문하기 →`,
    cartFloatTitle: '장바구니에 상품이 담겨 있어요',
    cartFloatDesc: '눌러서 바로 결제 & 포인트·쿠폰 적용',
    originalPriceLabel: '정상가',
    footerCompany: (c: string, ceo: string, biz: string) =>
      `상호명: ${c} | 대표자: ${ceo} | 사업자등록번호: ${biz}`,
    footerCS: '고객센터 / 주문문의',
    footerAdmin: '스토어 관리',
    currencySuffix: '원',
  },
  en: {
    logoTagline: 'Home-Style Banchan Shop',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    editProfile: 'Profile',
    logout: 'Sign Out',
    loggedOutToast: 'You have been signed out.',
    adminBtn: 'Store Admin',
    setupBtn: 'Setup',
    setupClose: 'Close Setup',
    bag: 'BAG',
    heroCouponBtn: 'Get Member Coupon',
    allCategory: 'All',
    searchPlaceholder: 'Search dishes or keywords...',
    clearSearch: 'Clear search',
    inStockOnly: 'In Stock Only',
    itemCount: (n: number) => `${n} items`,
    sortRecommended: 'Recommended',
    sortPriceAsc: 'Price: Low to High',
    sortDiscountDesc: 'Highest Discount',
    noProductsTitle: 'No dishes match your search or filter.',
    noProductsDesc: 'Try a different keyword or reset filters to view the full menu.',
    resetFilterBtn: 'View All Menu Items',
    addToCart: 'Add to Bag',
    buyNow: 'Buy Now',
    buyNowLong: 'Buy Now',
    soldOut: 'Sold Out',
    soldOutLong: 'Sold Out',
    soldOutToast: 'This item is temporarily sold out.',
    addedToCart: (name: string) => `🛒 Added [${name}] to your bag.`,
    cartTitle: (n: number) => `Shopping Bag (${n})`,
    cartEmptyTitle: 'Your shopping bag is empty.',
    cartEmptyDesc: 'Add your favorite dishes to check out together!',
    cartTotalLabel: 'Estimated Total',
    cartCheckoutBtn: (n: number) => `Checkout ${n} item(s) →`,
    cartFloatTitle: 'Items waiting in your bag',
    cartFloatDesc: 'Tap to check out & apply points or coupons',
    originalPriceLabel: 'Reg.',
    footerCompany: (c: string, ceo: string, biz: string) =>
      `Company: ${c} | CEO: ${ceo} | Business Reg.: ${biz}`,
    footerCS: 'Customer Care / Orders',
    footerAdmin: 'Store Admin',
    currencySuffix: ' KRW',
  },
} as const;

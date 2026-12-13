# BUY ME Frontend — পূর্ণাঙ্গ পর্যালোচনা রিপোর্ট

**রিপোর্টের তারিখ:** ১০ ডিসেম্বর ২০২৬  
**পর্যালোচনার পরিধি:** `buy-me` ফোল্ডারের Next.js frontend source, configuration, API service, state management এবং route structure।  
**পর্যালোচনার ধরন:** Source-code inspection এবং ESLint চালানো হয়েছে; কোনো source code পরিবর্তন করা হয়নি।

## ১. সারসংক্ষেপ

BUY ME একটি বাংলাদেশের অনলাইন স্টোরে পণ্যের দাম তুলনা, ডিল খোঁজা, wishlist, price alert এবং image-based product search-এর frontend। Public shopping flow-এর গুরুত্বপূর্ণ অংশগুলো backend API-এর সঙ্গে যুক্ত। Admin panel-এ বহু ব্যবস্থাপনা স্ক্রিন থাকলেও সেগুলোর বড় অংশ static/demo data ও local state-নির্ভর; বাস্তব admin backend integration এই frontend-এ পাওয়া যায়নি।

মূল শক্তি হলো typed API service layer, responsive mobile/desktop UI, reusable component library এবং React Query-এর ব্যবহার। প্রধান ঝুঁকি/অসম্পূর্ণতা হলো admin panel-এর demo আচরণ, product detail page-এ hardcoded তথ্য, এবং lint-এ একটি blocking error।

## ২. প্রযুক্তি ও কাঠামো

- **Framework:** Next.js 16 App Router, React 19, TypeScript।
- **Styling/UI:** Tailwind CSS 4, shadcn-ধাঁচের reusable UI components, Lucide icons।
- **Data fetching:** Axios API client এবং TanStack React Query।
- **Client state:** Zustand; authentication, wishlist, search/filter এবং search history-র জন্য আলাদা store।
- **প্রধান source area:**
  - `src/app` — route ও layout
  - `src/features` — search, products, auth, categories, admin-সহ feature UI
  - `src/components` — shared layout, home, product এবং UI components
  - `src/services` — backend API calls
  - `src/stores` — client state ও persisted state
  - `src/types` — API/domain type definitions

React Query-তে default stale time ৬০ সেকেন্ড, retry ১ বার, এবং window focus-এ refetch বন্ধ।

## ৩. Route ও ফিচার তালিকা

### Public/customer-facing

| Route | উদ্দেশ্য |
|---|---|
| `/` | Desktop ও mobile home, search, categories, trending products এবং deal preview |
| `/search` | পণ্য খোঁজা, sort/filter, pagination এবং ফলাফল |
| `/image-search` | ছবি upload/capture করে পণ্য শনাক্ত ও matching product খোঁজা |
| `/product/[slug]` | পণ্যের store offer তুলনা ও price information |
| `/categories` | সব category |
| `/categories/[slug]` | নির্দিষ্ট category-র পণ্য |
| `/deals` | deal tab অনুযায়ী price-drop/deal তালিকা |
| `/trending` | savings-ভিত্তিক trending তালিকা |
| `/wishlist` | সংরক্ষিত পণ্য |
| `/price-tracker` | tracked product ও target price |
| `/notifications` | notification দেখা ও read করা |
| `/history` | locally stored search history |
| `/profile` | account/profile, alert preference ও support links |
| `/login` | sign-in এবং registration |
| `/help` | FAQ |

### Admin

`/admin`, `/admin/app`, `/admin/data-sources`, `/admin/notifications`, `/admin/price-history`, `/admin/product-offers`, `/admin/products`, `/admin/products/new`, `/admin/search-analytics`, `/admin/shops`, `/admin/users` এবং `/admin/[section]` route রয়েছে।

Admin interface-এ dashboard metrics, product/shop/offer/source management, analytics, notification, user এবং app configuration-এর screen আছে। Screen coverage বিস্তৃত হলেও সেগুলোর বাস্তব backend integration সীমিত/অনুপস্থিত (বিস্তারিত নিচে)।

## ৪. ব্যবহারকারীর প্রধান flow ও API সংযোগ

### API-সংযুক্ত ফিচার

- **Search:** `/search` endpoint; query, category, brand, stock/new release, price range, sort ও pagination-সংক্রান্ত parameter পাঠায়।
- **Product ও category:** product detail, category list/detail এবং category product list API থেকে আসে।
- **Deals:** আলাদা deal tabs অনুযায়ী `/deals` endpoint।
- **Image search:** multipart form দিয়ে `/image-search` endpoint-এ image পাঠায়; ফলাফল থেকে text search-এ যাওয়ার flow আছে।
- **Authentication/profile:** login, register, logout, current-user fetch, profile update এবং alert preference update।
- **Wishlist:** signed-in user-এর wishlist server-এ; guest wishlist browser storage-এ।
- **Price tracker/notifications:** target-price create/update/delete, notification list/unread count এবং read actions।
- **Home:** category, trending product, best deal ও unread count API query করা হয়।

API base URL `NEXT_PUBLIC_API_URL` দিয়ে নির্ধারণ করা হয়; সেটি অনুপস্থিত হলে frontend `http://localhost:3001/api` ব্যবহার করে। ফলে production deployment-এ environment variable সঠিকভাবে দিতে হবে।

## ৫. State ও UI আচরণ

- Auth store access/refresh token ও user data persist করে; API client `401` পেলে একসঙ্গে refresh request সামলায় এবং প্রয়োজন হলে request retry করে।
- Wishlist store guest save-গুলো persist করে; signed-in অবস্থায় API-এর সঙ্গে sync করার code আছে।
- Search history সর্বোচ্চ ২০টি query browser storage-এ রাখে।
- Search/filter state Zustand-এ থাকে; search page-এ query parameter এবং store state—দুই উৎস ব্যবহৃত হয়।
- Responsive layout-এ কিছু screen-এর আলাদা mobile ও desktop implementation আছে। Shared header, navbar, product card, image, filters এবং UI primitives পুনর্ব্যবহৃত হয়েছে।

## ৬. পর্যালোচনায় পাওয়া বিষয়

### উচ্চ অগ্রাধিকার

1. **Admin panel বাস্তব ডেটা/operation-এর জন্য প্রস্তুত নয়।**  
   Admin dashboard-এ KPI, chart, API health এবং activity তথ্য code-এ নির্দিষ্ট sample value হিসেবে আছে। Admin product list-এও predefined product catalog ব্যবহৃত হয়; নতুন পণ্য session storage দিয়ে সাময়িকভাবে screen-এ আনা হয়। Admin section navigation-এও sample stats/rows আছে। এই frontend-এ admin CRUD/data-source/user/analytics-এর জন্য dedicated API service পাওয়া যায়নি। বাস্তব ব্যবহারের আগে backend integration এবং persistent save/update/delete প্রয়োজন।

2. **Product detail page-এ পণ্য-নির্দিষ্ট কিছু তথ্য hardcoded।**  
   Product API থেকে slug অনুযায়ী detail লোড হলেও specification card এবং price-summary-তে নির্দিষ্ট iPhone-এর specs/price লেখা আছে। অন্য product slug-এ গেলে তথ্যটি ভুলভাবে দেখাতে পারে। একই পেজের “Save to wishlist” control-এ click handler নেই, তাই সেটি দৃশ্যমান হলেও কাজ করে না।

3. **Admin route-এ frontend-level access check দেখা যায়নি।**  
   `/admin` route-গুলো সরাসরি admin view render করে; admin authentication/role check-এর কোনো shared guard এই route structure-এ পাওয়া যায়নি। Frontend guard একাই নিরাপত্তার বিকল্প নয়—backend-এ প্রতিটি admin endpoint-এ authorization নিশ্চিত করা জরুরি।

### মাঝারি অগ্রাধিকার

4. **ESLint বর্তমানে সফল হয় না।**  
   `src/features/admin/admin-products-view.tsx:335`-এ effect-এর ভিতরে synchronous `setState` ব্যবহারের জন্য `react-hooks/set-state-in-effect` error পাওয়া গেছে। এটি lint run ব্যর্থ করে।

5. **Lint warnings আছে।**
   - `src/features/admin/admin-data-sources-view.tsx`-এ unused `Check` import।
   - `src/features/products/product-details-view.tsx`-এ তিনটি raw `<img>` ব্যবহারের warning; Next Image/custom image loader বিবেচনা করা যেতে পারে।

6. **Automated frontend test file পাওয়া যায়নি।**  
   `src`-এর মধ্যে `.test` বা `.spec` pattern-এ কোনো test file মেলেনি। Search, wishlist, authentication এবং API mapping-এর regression test নেই।

7. **Production configuration যাচাই দরকার।**  
   API URL default localhost-এ যায়। Production/staging deployment-এ `NEXT_PUBLIC_API_URL` configure না করলে browser স্থানীয় backend-এ request করবে।

### অতিরিক্ত পর্যবেক্ষণ

- Search history, guest wishlist ও auth data browser storage-এর উপর নির্ভরশীল; browser/device পরিবর্তনে guest data বহন হবে না।
- Root document-এর `lang` attribute `en`; UI-র ভাষা ইংরেজি এবং মূল্য BDT-তে। বাংলা-ভাষী audience লক্ষ্য হলে localization আলাদা কাজ হিসেবে বিবেচনা করা যায়।
- `src/data/home-data.ts`-এ sample product list আছে; home view-গুলো API query ব্যবহার করছে। Data source-এ পুরোনো/অব্যবহৃত sample content রয়ে গেছে কি না যাচাই করা যেতে পারে।

## ৭. যাচাইয়ের ফল

- **ESLint:** ব্যর্থ — ১টি error, ৪টি warning।
- **Automated tests:** `src`-এ test/spec file পাওয়া যায়নি; test suite চালানো হয়নি।
- **Build/runtime/backend:** চালানো হয়নি। এই রিপোর্ট source inspection-ভিত্তিক; backend service/production environment-এর কার্যকারিতা এখানে যাচাই করা হয়নি।

## ৮. সুপারিশকৃত কাজের ক্রম

1. Product detail-এর hardcoded specs/price সরিয়ে API response থেকে render করা; wishlist button-কে বাস্তব action-এর সঙ্গে যুক্ত করা।
2. Admin UI-র প্রতিটি data/action-কে authenticated admin API-র সঙ্গে যুক্ত করা; sample data-কে স্পষ্ট demo mode-এ সীমিত রাখা।
3. Admin route/API authorization backend-এ নিশ্চিত করা এবং frontend-এ role-aware navigation/guard যোগ করার প্রয়োজন মূল্যায়ন করা।
4. Lint error ও warnings সমাধান করে lint/build CI-তে বাধ্যতামূলক করা।
5. Search, auth, wishlist ও price-alert flow-এর focused automated tests যোগ করা।
6. Production environment-এ `NEXT_PUBLIC_API_URL`, remote image policy এবং error/loading/empty state যাচাই করা।

## ৯. সামগ্রিক মূল্যায়ন

Customer-facing frontend-এর মূল flow-গুলো সুন্দরভাবে ভাগ করা এবং বহু ক্ষেত্রে API-সংযুক্ত। তবে বর্তমান অবস্থায় Admin panel-কে কার্যকর production management console হিসেবে ধরা যাবে না; সেটি মূলত UI prototype/demo। Product details-এর static তথ্য ও lint failure-ও release readiness কমায়। Admin data integration, product detail correctness এবং lint/test baseline ঠিক করা পরবর্তী release-এর প্রধান অগ্রাধিকার হওয়া উচিত।

"use client";

import { useState } from "react";

const categories = ['Coffee', 'Tea', 'Pastries', 'Sandwiches'];

const menuItems = {
  Coffee: [
    {
      name: 'Espresso',
      description: 'Strong, concentrated coffee',
      price: 20000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnDeeLRmY2c9rfd2RgDN1amkdYGVeSlG33fK4GWPlULPVBq4vO0CIvxFSuD9lJ-SJinPwG-LWo6JfhrXFNOqBZQjeJFolBZP9tB8O3kmMMsNGqDLWowJbp5qqUQTdIyQOAZFix0W499agRLKa0l1j6tqmIp64zqvDalGO5dsxhfoQGMbZfRkShXz2-2tlweJBij6mLO0YGDyMemDaR42Q4nhUtyyk8C7tVGG4vRbxrCphZsc2sM1LFSMZgtAEwKgWHCpKZeC_eRrHu',
    },
    {
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam',
      price: 25000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqESkSzOVWZIvtG8DXxm2gLUOpygoZ4Wb6b4JvFrMmHaguxusi2yn0J-Z9fOV3AtYNgXVoDDtMF7eLchbCO0GibMSSr-5i8rgMua22egaz6a5zIlos__k_HLfUqEkkLdwzJcsuUSO7vsn_iaYk6uQemzPFUEEIeIFW-mbiP9jv5KFC1D-ffaDUwx2bJ3bN1BxhJJOmbVaTrL0sbRpiSykRNttuaYhmXUrY9OgXq9fv6KD7rMmVZrWSMTQPO-5nxrFQBRjEq2v3BRMV',
    },
    {
      name: 'Latte',
      description: 'Espresso with steamed milk',
      price: 25000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3C_ceOnOxRWIMw7CdfcS_Q7SdLn67fOZgCIaz0pesCOvJ3w9LJQ9P7HDGbUz4bmRkYQIn738XW0RTsvIXf9beaIa4nLQjwzd4W9MIZG3P4an7BBGkERIF9TzCwnLn1siZPSgcIePtaC3rrIdSFllmor1hU5BXmOcoXUOXP3-4Z9M0Y-RGMtEhuVqQf6YuepMN0oKKVG5wevBhdV_2sCSfhh5HPgKOdVZI9c_CcfHBSxkF4zjAsXu4UE-dJkUz5R7wIGd0uWj87Fid',
    },
    {
      name: 'Americano',
      description: 'Espresso diluted with hot water',
      price: 22000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR5Yup_kkEoBNvLoJu-lBkCGNm-r85vnxjnYPcFpj6cG5zvcj-5pc_zJfXFu3_aCdIBWc4XbuckPSriI1hO3fdCmc6YCJ7a2x8peTPsfhmH_0tFj88AnboX8rZkm-rE8ITk477CeJ6b4IbG_2MdcRbsJOKaww4YzgTvg-8Ln61oYYiFm1knQQhyBetH7Yn1r-uX76nOr4tq7G3F1-TM1WZmz06M61FxzL35GC456VEF9O0FBOMO8j24WBQKO0wZ2HGfP_uH0cea0b4',
    },
  ],
  Tea: [
    {
      name: 'Black Tea',
      description: 'Classic black tea',
      price: 18000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIYA0_3hT_YMMfrtqEI9voP58sUbhhbxYgGErJHRITlqVgHNsET21yosE7zHJIHP-k9YosAzcMRsmy1K9uhjZCAn6m7bdtLzyIxHuqzInJFVXTFQ6p4nVvXBtbet6TIGBjIuvUeFwYvgbTgN6iazdB6w4qMMgSlzebQ4xTjQR6yuFLfSSUwmNX443jA5bpPjBZlzaNuaSCdckGlsEdT2yoxNBIURfSAJu3_vcXLDIJK68P1dmGtpa99GUDwnFwBhLdgRMj7D7vzMgO',
    },
    {
      name: 'Green Tea',
      description: 'Refreshing green tea',
      price: 18000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZfxs54qE9cCi7Hb1r0ULCFsIQm6cJ4NAc72qVlBM3GzTwUhiAz1KXASmRWqLeRDsCkSq9kmmuaqEjRjv_rGzqsPFC-mCxKwEPI_Tj-OhpYtxKVB4vnXlxtIGzCLxem6F1QU0ue2eluze_yES6yRbeDFNcZqhtKrlj27nHZpdw2CSoL39QYY9A8ywo9sHr1xq4b6FAp2b9xLgOx3ahTkitAtekAlOpQiF4sbyoJgmhgvTFcELAH4UbfWR8jv6rNB8z2ZV7l4oUajkN',
    },
    {
      name: 'Herbal Tea',
      description: 'Caffeine-free herbal infusions',
      price: 20000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLqUnrUYubknHSBk6HQi0PxOipaGLJ3DerbUpNKEgFpuYWUBpEuXiZEgIW1L-lLeZ_QuTjVrnH8KZCUg563z3F9IFCNm3O0MunWSIUGZrjt2jyoRy53_AZpFAgiHdK5XiD3RbpklZ7lNsxHvRerqWlAb6W-BRy3G-njrf9wVqzscCw-DIivO2XHwy5MWooEm_PWlkbNKeQhiB11knVQw437ld0CHhH0tOCAyFwTBUblNqEtvBXxcVY8XSYIdBlwxnjGm3YY-JVCHVD',
    },
    {
      name: 'Chai Latte',
      description: 'Spiced tea with milk',
      price: 28000,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3BiWNW2WSE6MarLiH1xtrmpSqLCmzxV3D4ruEsDrA5l2cSyjDzqB1RRBpvvn6dm4NOzf9is_3R9v6cjkNY62_USP_oryV-hgcO1srHPo1EEMaoyirxcSl3c37nEQmSishMDT8iHIvCRmGgcZvVvcMM-K1xDL94KWn2meY53O2MTfnWWuh-y2QJBIngNWOh6Ro-UnPBClKwc0OvUvv-YGcY_WcGLd8x2AhkA4C5PcY6vTClWuCYvaGWd2T59ai1zb5g0ILdFJ_03Rl',
    },
  ],
  Pastries: [
    {
      name: 'Croissant',
      description: 'Buttery, flaky French pastry',
      price: 20000,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
    },
    {
      name: 'Chocolate Muffin',
      description: 'Rich chocolate muffin',
      price: 18000,
      image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop',
    },
    {
      name: 'Blueberry Scone',
      description: 'Fresh blueberry scone',
      price: 22000,
      image: 'https://images.unsplash.com/photo-1626185616420-b67b6f3e3c76?w=400&h=300&fit=crop',
    },
    {
      name: 'Cinnamon Roll',
      description: 'Sweet cinnamon roll with icing',
      price: 25000,
      image: 'https://images.unsplash.com/photo-1626181097336-9f1cec04e91c?w=400&h=300&fit=crop',
    },
  ],
  Sandwiches: [
    {
      name: 'Club Sandwich',
      description: 'Triple-decker with chicken and bacon',
      price: 45000,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    },
    {
      name: 'Veggie Wrap',
      description: 'Fresh vegetables in tortilla wrap',
      price: 38000,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop',
    },
    {
      name: 'Tuna Melt',
      description: 'Grilled tuna sandwich with cheese',
      price: 42000,
      image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&h=300&fit=crop',
    },
    {
      name: 'BLT Sandwich',
      description: 'Bacon, lettuce, and tomato classic',
      price: 40000,
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop',
    },
  ],
};

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('Coffee');

  return (
    <main className="min-h-screen bg-background-light py-12">
      {/* Hero Section */}
      <div className="mb-12 text-center px-4">
        <h1 className="text-5xl font-bold text-text-light mb-4 font-serif">Our Menu</h1>
        <p className="text-xl text-text-light/70 max-w-2xl mx-auto">
          Deliciously crafted coffees, teas, and bites made with passion and expertise
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mb-12 flex justify-center px-4">
        <div className="inline-flex flex-wrap justify-center gap-3 bg-white rounded-xl p-2 shadow-md">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-md scale-105'
                  : 'text-text-light hover:bg-primary/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems[selectedCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-text-light mb-2">{item.name}</h4>
                <p className="text-text-light/70 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    Rp {item.price.toLocaleString('id-ID')}
                  </span>
                  <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 font-semibold text-sm shadow-md hover:shadow-lg">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {menuItems[selectedCategory as keyof typeof menuItems].length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-text-light/50">No items available in this category</p>
          </div>
        )}
      </div>
    </main>
  );
}

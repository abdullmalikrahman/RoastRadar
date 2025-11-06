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
  Pastries: [],
  Sandwiches: [],
};

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('Coffee');

  return (
    <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold text-primary">Our Menu</h2>
        <p className="mt-2 text-lg text-primary/70 dark:text-primary/60">
          Deliciously crafted coffees, teas, and bites.
        </p>
      </div>

      <div className="mb-8 flex justify-center">
        <div className="flex flex-wrap justify-center gap-2 rounded-full bg-primary/10 p-2 dark:bg-primary/20">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        <div>
          <h3 className="mb-6 text-2xl font-bold text-primary">{selectedCategory}</h3>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {menuItems[selectedCategory as keyof typeof menuItems].map((item, index) => (
              <div
                key={index}
                className="group flex transform flex-col overflow-hidden rounded-lg bg-white/50 shadow-md transition-transform duration-300 hover:-translate-y-1 dark:bg-background-dark/50"
              >
                <div
                  className="h-48 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${item.image}")` }}
                ></div>
                <div className="flex flex-1 flex-col p-4">
                  <h4 className="text-lg font-bold">{item.name}</h4>
                  <p className="flex-1 text-sm text-primary/80 dark:text-primary/70">
                    {item.description}
                  </p>
                  <p className="mt-2 text-lg font-bold text-primary">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

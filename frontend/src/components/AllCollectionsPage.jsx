import React from 'react';

const COLLECTIONS_DATA = [
  {
    _id: 'p1',
    id: 'col1',
    name: 'Aura Linen Combo Set',
    price: 999,
    compareAtPrice: 1999,
    image: '/image/c1.jpg',
    images: ['/image/c1.jpg'],
    description: 'A hand-tailored premium linen shirt paired with lightweight drawstring trousers. Designed for a sleek, resort-ready aesthetic.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  },
  {
    _id: 'p2',
    id: 'col2',
    name: 'Monaco Resort Shirt & Pant Set',
    price: 999,
    compareAtPrice: 2199,
    image: '/image/c2.jpg',
    images: ['/image/c2.jpg'],
    description: 'Crafted from high-grade flax blend fabric, offering unparalleled breathability and clean drape for casual luxury.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  },
  {
    _id: 'p3',
    id: 'col3',
    name: 'Riviera Sunset Linen Combo',
    price: 999,
    compareAtPrice: 2299,
    image: '/image/c3.jpg',
    images: ['/image/c3.jpg'],
    description: 'Mediterranean inspired ensemble combining a Cuban collar shirt with relaxed tailored trousers.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  },
  {
    _id: 'p4',
    id: 'col4',
    name: 'Elegance Silk Blend Combo',
    price: 999,
    compareAtPrice: 2499,
    image: '/image/c4.jpg',
    images: ['/image/c4.jpg'],
    description: 'Sophisticated evening wear featuring a silk-touch button-down paired with slim-fit pleat trousers.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  },
  {
    _id: 'p5',
    id: 'col5',
    name: 'Classic White & Earthy Trousers Set',
    price: 999,
    compareAtPrice: 1999,
    image: '/image/c5.jpg',
    images: ['/image/c5.jpg'],
    description: 'Crisp white top paired with neutral earthy-toned bottoms for effortless daily style.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  },
  {
    _id: 'p6',
    id: 'col6',
    name: 'Midnight Navy Signature Combo',
    price: 999,
    compareAtPrice: 2399,
    image: '/image/c6.jpg',
    images: ['/image/c6.jpg'],
    description: 'Deep navy shirt paired with contrasting light-colored trousers for a sharp, modern contrast look.',
    sizes: ['S / 30', 'M / 32', 'L / 34', 'XL / 36'],
    category: 'combo',
    availability: true,
    onSale: true
  }
];

const AllCollectionsPage = ({ onNavigate, onProductSelect }) => {
  const handleCollectionClick = (item, e) => {
    e.preventDefault();
    if (onProductSelect) {
      onProductSelect(item);
    } else if (onNavigate) {
      onNavigate('catalogue');
    }
  };

  return (
    <div className="bg-[#fcfbf7] min-h-screen text-[#1a1a1a] font-sans py-12 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Title matching screenshot */}
        <h1 className="text-[36px] sm:text-[44px] font-heading font-serif text-[#11233b] mb-10 tracking-tight">
          Collections
        </h1>

        {/* 3-Column Grid matching screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {COLLECTIONS_DATA.map((col) => (
            <div 
              key={col.id}
              onClick={(e) => handleCollectionClick(col, e)}
              className="group cursor-pointer flex flex-col space-y-4"
            >
              {/* Card Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden bg-neutral-100 relative">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Title & Arrow Below Image matching screenshot */}
              <div className="text-left">
                <h3 className="text-[16px] sm:text-[18px] font-serif text-[#2a2a2a] group-hover:text-black transition-colors inline-flex items-center gap-1.5 font-medium">
                  {col.name} <span className="text-[16px] transition-transform duration-300 group-hover:translate-x-1">→</span>
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllCollectionsPage;

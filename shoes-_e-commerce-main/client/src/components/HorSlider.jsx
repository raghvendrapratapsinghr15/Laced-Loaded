import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishList } from '../context/WishListContext';
import { useCart } from '../context/CartContext';

const HeartIcon = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill={filled ? '#ef4444' : 'none'}
        stroke={filled ? '#ef4444' : '#9ca3af'}
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className="w-4 h-4 transition-all duration-200">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
);

const HorSlider = ({ product }) => {
    const { toggleItemWishList, list } = useWishList();
    const { toggleItemCart, cartList } = useCart();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);
    const inCart = cartList.includes(product._id);
    const inWish = list.includes(product._id);

    const { _id, img, title, sellPrice, mrp, discount, brand, category, rating, reviews } = product;

    const categoryLabel = category === 'child' ? 'Kids'
        : category === 'men' ? "Men's"
        : category === 'women' ? "Women's"
        : 'Unisex';

    const handleBuyNow = (e) => {
        e.preventDefault();
        if (!inCart) toggleItemCart(_id);
        navigate('/cart');
    };

    const handleCartToggle = (e) => {
        e.preventDefault();
        toggleItemCart(_id);
    };

    const handleWish = (e) => {
        e.preventDefault();
        toggleItemWishList(_id);
    };

    return (
        <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col xs:w-[160px] sm:w-[185px] md:w-[220px] flex-shrink-0">
            {/* Discount badge */}
            {discount >= 25 && (
                <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {discount}% OFF
                </span>
            )}

            {/* Wishlist button */}
            <button
                onClick={handleWish}
                className="absolute top-2 right-2 z-10 bg-white rounded-full p-1.5 shadow-md hover:scale-110 transition-transform duration-200"
                aria-label="Toggle wishlist"
            >
                <HeartIcon filled={inWish} />
            </button>

            {/* Image */}
            <Link to={`/product-details/${_id}`} className="block">
                <div className="xs:h-32 md:h-40 bg-gray-50 flex items-center justify-center overflow-hidden px-3 pt-5 pb-2">
                    <img
                        src={img}
                        alt={title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        onError={e => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop';
                        }}
                    />
                </div>
            </Link>

            {/* Info */}
            <div className="flex flex-col flex-1 p-2.5 gap-1">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-semibold text-gray-500">{brand}</span>
                    <span className="text-[10px] text-gray-400">{categoryLabel}</span>
                </div>

                <Link to={`/product-details/${_id}`}>
                    <p className="text-xs font-semibold text-gray-800 leading-tight line-clamp-2 hover:text-black">
                        {title}
                    </p>
                </Link>

                <div className="flex items-center gap-1 text-[10px]">
                    <span className="text-yellow-400">★</span>
                    <span className="font-semibold text-gray-700">{rating}</span>
                    {reviews && <span className="text-gray-400">({reviews.toLocaleString()})</span>}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-gray-900">
                        ₹{new Intl.NumberFormat('en-IN').format(sellPrice)}
                    </span>
                    {mrp && <span className="text-[10px] line-through text-gray-400">₹{mrp}</span>}
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[10px] text-gray-500">Qty:</span>
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                        <button
                            onClick={e => { e.preventDefault(); setQty(q => Math.max(1, q - 1)); }}
                            className="px-1.5 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 font-bold"
                        >−</button>
                        <span className="px-2 text-xs font-semibold">{qty}</span>
                        <button
                            onClick={e => { e.preventDefault(); setQty(q => Math.min(5, q + 1)); }}
                            className="px-1.5 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 font-bold"
                        >+</button>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-1.5 mt-2">
                    <button
                        onClick={handleCartToggle}
                        className={`flex-1 py-1 text-[10px] font-semibold rounded-lg border transition-all duration-200 ${
                            inCart
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-gray-300 hover:border-black'
                        }`}
                    >
                        {inCart ? '✓ Cart' : '+ Cart'}
                    </button>
                    <button
                        onClick={handleBuyNow}
                        className="flex-1 py-1 text-[10px] font-semibold rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HorSlider;

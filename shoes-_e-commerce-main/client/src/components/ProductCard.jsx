import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishList } from '../context/WishListContext';
import { useCart } from '../context/CartContext';

const HeartIcon = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
        fill={filled ? '#ef4444' : 'none'}
        stroke={filled ? '#ef4444' : '#9ca3af'}
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className="w-5 h-5 transition-all duration-200">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
);

const ProductCard = ({ product }) => {
    const { toggleItemWishList, list } = useWishList();
    const { toggleItemCart, cartList } = useCart();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);
    const inCart = cartList.includes(product._id);
    const inWish = list.includes(product._id);

    const { _id, img, title, sellPrice, brand, category, mrp, discount, rating, reviews } = product;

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

    const decQty = (e) => {
        e.preventDefault();
        setQty(q => Math.max(1, q - 1));
    };

    const incQty = (e) => {
        e.preventDefault();
        setQty(q => Math.min(5, q + 1));
    };

    return (
        <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col w-full">
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                {discount >= 25 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {discount}% OFF
                    </span>
                )}
                {rating >= 4.5 && (
                    <span className="bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        TOP RATED
                    </span>
                )}
            </div>

            {/* Wishlist */}
            <button
                onClick={handleWish}
                className="absolute top-3 right-3 z-10 bg-white rounded-full p-1.5 shadow-md hover:scale-110 transition-transform duration-200"
                aria-label="Toggle wishlist"
            >
                <HeartIcon filled={inWish} />
            </button>

            {/* Image */}
            <Link to={`/product-details/${_id}`} className="block">
                <div className="h-48 md:h-56 bg-gray-50 flex items-center justify-center overflow-hidden px-4 pt-6 pb-2">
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
            <div className="flex flex-col flex-1 p-3 gap-1">
                <div className="flex justify-between items-center text-xs text-gray-400">
                    <span className="font-semibold text-gray-500">{brand}</span>
                    <span>{categoryLabel} Shoes</span>
                </div>

                <Link to={`/product-details/${_id}`}>
                    <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2 hover:text-black transition-colors">
                        {title}
                    </p>
                </Link>

                <div className="flex items-center gap-1 text-xs">
                    <span className="text-yellow-400">★</span>
                    <span className="font-semibold text-gray-700">{rating}</span>
                    {reviews && <span className="text-gray-400">({reviews.toLocaleString()})</span>}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-base font-extrabold text-gray-900">
                        ₹{new Intl.NumberFormat('en-IN').format(sellPrice)}
                    </span>
                    {mrp && <span className="text-xs line-through text-gray-400">₹{mrp}</span>}
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">Qty:</span>
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                            onClick={decQty}
                            className="px-2 py-0.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-colors"
                        >−</button>
                        <span className="px-3 text-sm font-semibold text-gray-800">{qty}</span>
                        <button
                            onClick={incQty}
                            className="px-2 py-0.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-colors"
                        >+</button>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-3">
                    <button
                        onClick={handleCartToggle}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                            inCart
                                ? 'bg-black text-white border-black hover:bg-gray-800'
                                : 'bg-white text-black border-gray-300 hover:border-black hover:bg-gray-50'
                        }`}
                    >
                        {inCart ? '✓ In Cart' : '+ Cart'}
                    </button>
                    <button
                        onClick={handleBuyNow}
                        className="flex-1 py-1.5 text-xs font-semibold rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors duration-200"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;

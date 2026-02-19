import React, { useState } from 'react';
import CategoryTabs from '../components/CategoryTabs';
import FoodCard from '../components/FoodCard';
import OrderSummary from '../components/OrderSummary';
import PaymentView from '../components/PaymentView';

const FOOD_DATA = [
    { id: 1, name: 'Butter Chicken', price: 85000, category: 'main', available: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=200' },
    { id: 2, name: 'French Fries', price: 25000, category: 'appetizer', available: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=200' },
    { id: 3, name: 'Roast Beef', price: 150000, category: 'main', available: true, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=200' },
    { id: 4, name: 'Sauerkraut', price: 35000, category: 'appetizer', available: true, image: 'https://ourgabledhome.com/wp-content/uploads/2022/05/Authentic-German-sauerkraut.jpg' },
    { id: 5, name: 'Beef Kebab', price: 45000, category: 'appetizer', available: false, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=200' },
    { id: 6, name: 'Fish and Chips', price: 75000, category: 'main', available: true, image: 'https://yumandrun.com/wp-content/uploads/2025/04/u3577635729_Fish_and_chips_recipe_lovers_rejoice_youre_about__9aa0c99f-0dde-481e-a01e-f82ccc33cfa6_1-1.png' },
    { id: 7, name: 'Wagyu Steak', price: 250000, category: 'main', available: true, image: 'https://www.eatthis.com/wp-content/uploads/sites/4/2020/01/wagyu-beef.jpg?quality=82&strip=1' },
    { id: 8, name: 'Chicken Ramen', price: 55000, category: 'main', available: true, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=200' },
    { id: 9, name: 'Pasta Bolognese', price: 65000, category: 'main', available: true, image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&q=80&w=200' },
    { id: 10, name: 'Vegetable Salad', price: 40000, category: 'appetizer', available: true, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200' },
    { id: 11, name: 'Fried Rice', price: 35000, category: 'main', available: true, image: 'https://www.sugarspicenmore.com/wp-content/uploads/2022/08/Nasi-Goreng-3-rotated.jpg' },
];

const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'main', label: 'Main Course' },
    { id: 'dessert', label: 'Dessert' },
    { id: 'appetizer', label: 'Appetizer' },
];

const MenuOrder = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [cart, setCart] = useState([]);
    const [showPayment, setShowPayment] = useState(false);

    const categoriesWithCounts = CATEGORIES.map(cat => ({
        ...cat,
        count: cat.id === 'all'
            ? FOOD_DATA.length
            : FOOD_DATA.filter(food => food.category === cat.id).length
    }));

    const filteredFood = FOOD_DATA.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const addToCart = (item) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.1;

    return (
        <div style={styles.pageBody}>
            <div style={styles.menuSection}>
                <CategoryTabs
                    categories={categoriesWithCounts}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />

                <div style={styles.foodGrid}>
                    {filteredFood.length > 0 ? (
                        filteredFood.map(item => (
                            <FoodCard key={item.id} item={item} onAddToCart={addToCart} />
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#6F767E' }}>
                            No food found matching your search.
                        </div>
                    )}
                </div>
            </div>

            <div style={{ width: '320px' }}></div> {/* Spacer for fixed cart */}
            <OrderSummary
                cartItems={cart}
                onRemove={removeFromCart}
                onConfirm={() => setShowPayment(true)}
            />

            {showPayment && (
                <PaymentView
                    total={totalAmount}
                    onBack={() => setShowPayment(false)}
                    onComplete={() => {
                        alert('Order Completed!');
                        setCart([]);
                        setShowPayment(false);
                    }}
                />
            )}
        </div>
    );
};

const styles = {
    pageBody: {
        padding: '32px',
        display: 'flex',
        gap: '32px',
        flex: 1,
    },
    menuSection: {
        flex: 1,
    },
    foodGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '24px',
    },
};

export default MenuOrder;

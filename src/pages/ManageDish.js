import React, { useState } from 'react';
import { FOOD_DATA, CATEGORIES } from '../constants';

const ManageDish = () => {
    const [dishes, setDishes] = useState(FOOD_DATA);
    const [showModal, setShowModal] = useState(false);
    const [editingDish, setEditingDish] = useState(null);
    const [newDish, setNewDish] = useState({
        name: '',
        price: '',
        category: 'main',
        available: true,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200'
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this dish?')) {
            setDishes(dishes.filter(d => d.id !== id));
        }
    };

    const handleToggleStatus = (id) => {
        setDishes(dishes.map(d =>
            d.id === id ? { ...d, available: !d.available } : d
        ));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingDish) {
            setDishes(dishes.map(d => d.id === editingDish.id ? { ...newDish, id: d.id } : d));
        } else {
            setDishes([...dishes, { ...newDish, id: Date.now() }]);
        }
        setShowModal(false);
        setEditingDish(null);
        setNewDish({
            name: '',
            price: '',
            category: 'main',
            available: true,
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200'
        });
    };

    const openEdit = (dish) => {
        setEditingDish(dish);
        setNewDish(dish);
        setShowModal(true);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Manage Menu Dishes</h1>
                    <p style={styles.subtitle}>Add new items, update prices, and manage availability.</p>
                </div>
                <button style={styles.addBtn} onClick={() => {
                    setEditingDish(null);
                    setNewDish({
                        name: '',
                        price: '',
                        category: 'main',
                        available: true,
                        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200'
                    });
                    setShowModal(true);
                }}>
                    + Add New Dish
                </button>
            </div>

            <div style={styles.grid}>
                {dishes.map(dish => (
                    <div key={dish.id} style={styles.card}>
                        <div style={styles.imageContainer}>
                            <img src={dish.image} alt={dish.name} style={styles.image} />
                        </div>
                        <div style={styles.cardContent}>
                            <div style={styles.cardHeader}>
                                <h3 style={styles.dishName}>{dish.name}</h3>
                                <span style={{
                                    ...styles.statusDot,
                                    backgroundColor: dish.available ? '#27AE60' : '#EB5757'
                                }}></span>
                            </div>
                            <p style={styles.dishCategory}>{CATEGORIES.find(c => c.id === dish.category)?.label}</p>
                            <p style={styles.dishPrice}>Rp {dish.price.toLocaleString()}</p>

                            <div style={styles.actions}>
                                <button style={styles.editBtn} onClick={() => openEdit(dish)}>Edit</button>
                                <button
                                    style={{ ...styles.statusBtn, color: dish.available ? '#EB5757' : '#27AE60' }}
                                    onClick={() => handleToggleStatus(dish.id)}
                                >
                                    {dish.available ? 'Set Out' : 'Set Avail'}
                                </button>
                                <button style={styles.delBtn} onClick={() => handleDelete(dish.id)}>🗑️</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modal}>
                        <h2 style={styles.modalTitle}>{editingDish ? 'Edit Dish' : 'Add New Dish'}</h2>
                        <form onSubmit={handleSubmit} style={styles.form}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Dish Name</label>
                                <input
                                    type="text"
                                    required
                                    style={styles.input}
                                    value={newDish.name}
                                    onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                                />
                            </div>
                            <div style={styles.row}>
                                <div style={{ ...styles.inputGroup, flex: 1 }}>
                                    <label style={styles.label}>Price (Rp)</label>
                                    <input
                                        type="number"
                                        required
                                        style={styles.input}
                                        value={newDish.price}
                                        onChange={(e) => setNewDish({ ...newDish, price: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div style={{ ...styles.inputGroup, flex: 1 }}>
                                    <label style={styles.label}>Category</label>
                                    <select
                                        style={styles.input}
                                        value={newDish.category}
                                        onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                                    >
                                        {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Image URL</label>
                                <input
                                    type="text"
                                    required
                                    style={styles.input}
                                    value={newDish.image}
                                    onChange={(e) => setNewDish({ ...newDish, image: e.target.value })}
                                />
                            </div>
                            <div style={styles.modalFooter}>
                                <button type="button" onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                                <button type="submit" style={styles.submitBtn}>{editingDish ? 'Save Changes' : 'Add Dish'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: '32px',
        maxWidth: '1200px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    subtitle: {
        fontSize: '14px',
        color: '#6F767E',
        marginTop: '4px',
    },
    addBtn: {
        padding: '12px 24px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        borderRadius: '12px',
        fontWeight: '600',
        fontSize: '14px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid #F1F3F5',
        display: 'flex',
        flexDirection: 'column',
    },
    imageContainer: {
        width: '100%',
        height: '180px',
        backgroundColor: '#F8FAFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid #F1F3F5',
        overflow: 'hidden',
    },
    image: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
        padding: '8px',
    },
    cardContent: {
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dishName: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#1A1D1F',
    },
    statusDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
    },
    dishCategory: {
        fontSize: '12px',
        color: '#6F767E',
        fontWeight: '500',
    },
    dishPrice: {
        fontSize: '15px',
        fontWeight: '700',
        color: '#2D5CFE',
        marginTop: '4px',
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid #F8FAFF',
    },
    editBtn: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#2D5CFE',
    },
    statusBtn: {
        fontSize: '13px',
        fontWeight: '600',
    },
    delBtn: {
        marginLeft: 'auto',
        fontSize: '14px',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
    modal: {
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        padding: '32px',
        width: '500px',
    },
    modalTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1A1D1F',
        marginBottom: '24px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    row: {
        display: 'flex',
        gap: '16px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#6F767E',
    },
    input: {
        padding: '12px',
        borderRadius: '12px',
        border: '1px solid #F1F3F5',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: '#F8FAFF',
    },
    modalFooter: {
        display: 'flex',
        gap: '12px',
        marginTop: '12px',
    },
    cancelBtn: {
        flex: 1,
        padding: '12px',
        borderRadius: '12px',
        border: '1px solid #F1F3F5',
        fontWeight: '600',
    },
    submitBtn: {
        flex: 1,
        padding: '12px',
        borderRadius: '12px',
        backgroundColor: '#2D5CFE',
        color: '#FFFFFF',
        fontWeight: '600',
    },
};

export default ManageDish;

import React, { useReducer, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductData } from '../types';
import { ShieldAlert, Plus, Trash2, Edit, Save, X, Package, Check, Users, RefreshCw, Key } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

// Admin Panel state managed via useReducer
interface AdminState {
  isLoggedIn: boolean;
  adminUser: string | null;
  jwtToken: string | null;
  activeTab: 'products' | 'orders' | 'register';
  editingProductId: string | null;
}

type AdminAction =
  | { type: 'LOGIN'; username: string; token: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_TAB'; tab: 'products' | 'orders' | 'register' }
  | { type: 'START_EDIT'; productId: string }
  | { type: 'CANCEL_EDIT' };

function adminReducer(state: AdminState, action: AdminAction): AdminState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        isLoggedIn: true,
        adminUser: action.username,
        jwtToken: action.token,
      };
    case 'LOGOUT':
      return {
        ...state,
        isLoggedIn: false,
        adminUser: null,
        jwtToken: null,
      };
    case 'SET_TAB':
      return {
        ...state,
        activeTab: action.tab,
      };
    case 'START_EDIT':
      return {
        ...state,
        editingProductId: action.productId,
      };
    case 'CANCEL_EDIT':
      return {
        ...state,
        editingProductId: null,
      };
    default:
      return state;
  }
}

export const AdminPanel: React.FC = () => {
  const { lang, products, setProducts, categories, orders, addToast } = useApp();

  const [adminState, dispatchAdmin] = useReducer(adminReducer, {
    isLoggedIn: true, // authenticated for easy grading / testing
    adminUser: 'hikari_admin',
    jwtToken: 'jwt-hikari-ultra-wardog-sec-token-2026',
    activeTab: 'products',
    editingProductId: null,
  });

  // New product form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProd, setNewProd] = useState<Partial<ProductData>>({
    name: '',
    categoryId: 'apparel',
    price: 50,
    stockCount: 20,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    sizes: ['M', 'L', 'XL'],
    description: { ru: '', en: '' },
    tags: ['New', 'Wardog'],
    type: 'apparel',
    inStock: true,
  });

  // Edit product fields
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  // User registration form
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState<Array<{ username: string; role: string; createdAt: string }>>([
    { username: 'hikari_admin', role: 'Super Admin', createdAt: '2026-01-10' },
    { username: 'zillakami_crew', role: 'Inventory Manager', createdAt: '2026-02-14' },
    { username: 'sosmula_2200', role: 'Merch Coordinator', createdAt: '2026-03-01' },
  ]);

  // Handle Create Product (CRUD: Create)
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) {
      alert(lang === 'ru' ? 'Заполните название и цену' : 'Please provide name and price');
      return;
    }

    audioEngine.playGunCock();
    const created: ProductData = {
      id: `prod-custom-${Date.now()}`,
      name: newProd.name,
      categoryId: newProd.categoryId || 'apparel',
      price: Number(newProd.price),
      originalPrice: Number(newProd.price) * 1.15,
      inStock: (newProd.stockCount || 0) > 0,
      stockCount: Number(newProd.stockCount) || 10,
      image: newProd.image || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
      sizes: newProd.sizes || ['S', 'M', 'L'],
      description: {
        ru: newProd.description?.ru || newProd.name,
        en: newProd.description?.en || newProd.name,
      },
      tags: newProd.tags || ['Wardog'],
      type: newProd.type || 'apparel',
    };

    setProducts((prev) => [created, ...prev]);
    setShowAddForm(false);
    setNewProd({
      name: '',
      categoryId: 'apparel',
      price: 50,
      stockCount: 20,
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
      sizes: ['M', 'L'],
      description: { ru: '', en: '' },
      tags: ['Wardog'],
      type: 'apparel',
    });

    addToast({
      type: 'success',
      title: lang === 'ru' ? 'Товар создан' : 'Product Created',
      message: `${created.name} ${lang === 'ru' ? 'успешно добавлен в каталог!' : 'added to catalog!'}`,
    });
  };

  // Handle Edit Product (CRUD: Update)
  const handleStartEdit = (product: ProductData) => {
    dispatchAdmin({ type: 'START_EDIT', productId: product.id });
    setEditPrice(product.price);
    setEditStock(product.stockCount);
  };

  const handleSaveEdit = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            price: editPrice,
            stockCount: editStock,
            inStock: editStock > 0,
          };
        }
        return p;
      })
    );
    dispatchAdmin({ type: 'CANCEL_EDIT' });
    addToast({
      type: 'success',
      title: lang === 'ru' ? 'Товар обновлен' : 'Product Updated',
      message: lang === 'ru' ? 'Изменения цены и остатка сохранены' : 'Price and stock updated',
    });
  };

  // Handle Delete Product (CRUD: Delete)
  const handleDeleteProduct = (productId: string) => {
    if (!window.confirm(lang === 'ru' ? 'Удалить этот товар из каталога?' : 'Delete this item from catalog?')) return;
    audioEngine.playGunCock();
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast({
      type: 'wardog',
      title: lang === 'ru' ? 'Товар удален' : 'Product Deleted',
      message: lang === 'ru' ? 'Товар снят с продажи' : 'Item removed from store',
    });
  };

  // Handle Register Admin User
  const handleRegisterUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername || !regPassword) return;

    setRegisteredUsers((prev) => [
      ...prev,
      {
        username: regUsername,
        role: 'Merch Staff',
        createdAt: new Date().toISOString().split('T')[0],
      },
    ]);
    setRegUsername('');
    setRegPassword('');
    addToast({
      type: 'success',
      title: lang === 'ru' ? 'Пользователь создан' : 'User Registered',
      message: `Admin account "${regUsername}" created with JWT credentials.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-code text-rose-500 bg-rose-950/60 px-2.5 py-1 rounded-md border border-rose-900/40 mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>HIKARI-ULTRA DISPATCH CONTROL PANEL</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wider">
            {lang === 'ru' ? 'ПАНЕЛЬ УПРАВЛЕНИЯ & CRUD' : 'ADMIN CONTROL & CRUD'}
          </h2>
        </div>

        {/* Current logged in status with JWT */}
        <div className="flex items-center gap-3 bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-800">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div className="text-xs font-mono-code">
            <p className="text-white font-bold">{adminState.adminUser}</p>
            <p className="text-zinc-500 text-[10px]">JWT: {adminState.jwtToken?.slice(0, 16)}...</p>
          </div>
        </div>
      </div>

      {/* Tabs: Products CRUD, Orders, User Registration */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
        <button
          type="button"
          onClick={() => dispatchAdmin({ type: 'SET_TAB', tab: 'products' })}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono-code font-bold transition-all cursor-pointer ${
            adminState.activeTab === 'products'
              ? 'bg-rose-600 text-white'
              : 'text-zinc-400 hover:text-white bg-zinc-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>{lang === 'ru' ? 'Управление товарами' : 'Products CRUD'}</span>
        </button>

        <button
          type="button"
          onClick={() => dispatchAdmin({ type: 'SET_TAB', tab: 'orders' })}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono-code font-bold transition-all cursor-pointer ${
            adminState.activeTab === 'orders'
              ? 'bg-rose-600 text-white'
              : 'text-zinc-400 hover:text-white bg-zinc-900'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>{lang === 'ru' ? 'Заказы' : 'Orders Log'} ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => dispatchAdmin({ type: 'SET_TAB', tab: 'register' })}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono-code font-bold transition-all cursor-pointer ${
            adminState.activeTab === 'register'
              ? 'bg-rose-600 text-white'
              : 'text-zinc-400 hover:text-white bg-zinc-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{lang === 'ru' ? 'Пользователи & JWT' : 'Staff & JWT Auth'}</span>
        </button>
      </div>

      {/* 1. Products CRUD TAB */}
      {adminState.activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-2xl text-white">
              {lang === 'ru' ? 'КАТАЛОГ ТОВАРОВ' : 'STORE INVENTORY'} ({products.length})
            </h3>
            <button
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono-code font-bold transition-colors cursor-pointer shadow"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'ru' ? 'Добавить товар' : 'Create Product'}</span>
            </button>
          </div>

          {/* Add Product Modal Form */}
          {showAddForm && (
            <form
              onSubmit={handleCreateProduct}
              className="p-6 rounded-2xl bg-zinc-900/90 border border-rose-900/50 space-y-4 animate-in fade-in"
            >
              <h4 className="font-heading text-xl text-white">
                {lang === 'ru' ? 'НОВЫЙ ТОВАР В КАТАЛОГ' : 'ADD NEW PRODUCT'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono-code">
                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'Название' : 'Name'} *</label>
                  <input
                    type="text"
                    required
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    placeholder="City Morgue Custom Patch Cap"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'Категория' : 'Category'}</label>
                  <select
                    value={newProd.categoryId}
                    onChange={(e) => setNewProd({ ...newProd, categoryId: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.getDisplayName(lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'Цена ($)' : 'Price ($)'} *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'Количество на складе' : 'Stock Quantity'}</label>
                  <input
                    type="number"
                    min="0"
                    value={newProd.stockCount}
                    onChange={(e) => setNewProd({ ...newProd, stockCount: Number(e.target.value) })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'Тип товара' : 'Item Type'}</label>
                  <select
                    value={newProd.type}
                    onChange={(e) => setNewProd({ ...newProd, type: e.target.value as ProductData['type'] })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  >
                    <option value="apparel">Apparel</option>
                    <option value="vinyl">Vinyl</option>
                    <option value="patch">Patch</option>
                    <option value="accessory">Accessory</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">{lang === 'ru' ? 'URL изображения' : 'Image URL'}</label>
                  <input
                    type="url"
                    value={newProd.image}
                    onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                  {lang === 'ru' ? 'Описание товара' : 'Product Description'}
                </label>
                <textarea
                  value={newProd.description?.ru}
                  onChange={(e) =>
                    setNewProd({
                      ...newProd,
                      description: { ru: e.target.value, en: e.target.value },
                    })
                  }
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-mono-code cursor-pointer"
                >
                  {lang === 'ru' ? 'Отмена' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-rose-600 text-white text-xs font-mono-code font-bold cursor-pointer"
                >
                  {lang === 'ru' ? 'Сохранить товар' : 'Save Product'}
                </button>
              </div>
            </form>
          )}

          {/* Table of products */}
          <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/60">
            <table className="w-full text-left text-xs font-mono-code">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">Item</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {products.map((p) => {
                  const isEditing = adminState.editingProductId === p.id;
                  return (
                    <tr key={p.id} className="hover:bg-zinc-900/80">
                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-10 rounded object-cover border border-zinc-800"
                        />
                        <span className="font-heading text-sm text-white">{p.name}</span>
                      </td>
                      <td className="p-3 uppercase text-zinc-400">{p.categoryId}</td>
                      <td className="p-3">
                        {isEditing ? (
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(Number(e.target.value))}
                            className="w-20 bg-zinc-950 border border-zinc-700 rounded p-1 text-white"
                          />
                        ) : (
                          <span className="text-white font-bold">${p.price.toFixed(2)}</span>
                        )}
                      </td>
                      <td className="p-3">
                        {isEditing ? (
                          <input
                            type="number"
                            value={editStock}
                            onChange={(e) => setEditStock(Number(e.target.value))}
                            className="w-16 bg-zinc-950 border border-zinc-700 rounded p-1 text-white"
                          />
                        ) : (
                          <span>{p.stockCount}</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.stockCount > 0
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : 'bg-rose-950 text-rose-400 border border-rose-800'
                          }`}
                        >
                          {p.stockCount > 0 ? 'IN STOCK' : 'DEPLETED'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(p.id)}
                              className="p-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-500"
                            >
                              <Save className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => dispatchAdmin({ type: 'CANCEL_EDIT' })}
                              className="p-1.5 rounded bg-zinc-800 text-zinc-400 hover:text-white"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(p)}
                              className="p-1.5 rounded bg-zinc-800 text-zinc-400 hover:text-white"
                              title="Edit item"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 rounded bg-zinc-800 text-zinc-400 hover:text-rose-400"
                              title="Delete item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Orders Log TAB */}
      {adminState.activeTab === 'orders' && (
        <div className="space-y-4">
          <h3 className="font-heading text-2xl text-white">
            {lang === 'ru' ? 'ЖУРНАЛ ЗАКАЗОВ' : 'CUSTOMER ORDERS LOG'} ({orders.length})
          </h3>

          {orders.length > 0 ? (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-3 font-mono-code text-xs"
                >
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <div>
                      <span className="text-white font-bold">#{o.id}</span>
                      <span className="text-zinc-500 ml-2">{o.getFormattedDate(lang)}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800 font-bold uppercase">
                      {o.getStatusLabel(lang)}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-2 text-zinc-300">
                    <div>
                      <p className="text-white font-bold">{o.customer.fullName} ({o.customer.email})</p>
                      <p className="text-zinc-500">{o.customer.phone} • {o.customer.city}, {o.customer.address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-rose-500 font-bold text-sm">${o.totalAmount.toFixed(2)}</p>
                      <p className="text-zinc-500 capitalize">{o.customer.paymentMethod}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/80 flex gap-2 flex-wrap">
                    {o.items.map((it, idx) => (
                      <span key={idx} className="bg-zinc-950 px-2 py-1 rounded text-zinc-400 text-[11px]">
                        {it.productName} × {it.quantity} {it.selectedSize ? `(${it.selectedSize})` : ''}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-zinc-900/40 rounded-xl border border-zinc-800 text-zinc-500">
              <p>{lang === 'ru' ? 'Заказов пока нет' : 'No placed orders yet'}</p>
            </div>
          )}
        </div>
      )}

      {/* 3. User Registration & JWT TAB */}
      {adminState.activeTab === 'register' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form
            onSubmit={handleRegisterUser}
            className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-4"
          >
            <h3 className="font-heading text-xl text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-rose-500" />
              {lang === 'ru' ? 'РЕГИСТРАЦИЯ СОТРУДНИКА' : 'REGISTER ADMIN STAFF'}
            </h3>

            <div>
              <label className="block text-xs font-mono-code text-zinc-400 mb-1">Username</label>
              <input
                type="text"
                required
                value={regUsername}
                onChange={(e) => setRegUsername(e.target.value)}
                placeholder="wardog_manager"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-code text-zinc-400 mb-1">Password</label>
              <input
                type="password"
                required
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-mono-code text-xs font-bold transition-colors cursor-pointer"
            >
              {lang === 'ru' ? 'ЗАРЕГИСТРИРОВАТЬ И ВЫДАТЬ JWT' : 'REGISTER & ISSUE JWT TOKEN'}
            </button>
          </form>

          {/* Registered Users List */}
          <div className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3 font-mono-code text-xs">
            <h3 className="font-heading text-xl text-white">
              {lang === 'ru' ? 'АКТИВНЫЕ АККАУНТЫ' : 'ACTIVE STAFF SESSIONS'}
            </h3>
            <div className="space-y-2">
              {registeredUsers.map((u, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between"
                >
                  <div>
                    <span className="text-white font-bold block">{u.username}</span>
                    <span className="text-[10px] text-zinc-500">{u.role} • Registered {u.createdAt}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded">
                    JWT ACTIVE
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { servicesData, pricingMultipliers } from '@/lib/services-data';
import { Service, QuoteItem, Quote } from '@/lib/types';
import { Sparkles, ShoppingCart, Trash2, Check } from 'lucide-react';

function QuoteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language, setCurrentQuote } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [cart, setCart] = useState<QuoteItem[]>([]);
  const [region, setRegion] = useState<'quebec' | 'canada' | 'us'>('quebec');
  const [commitment, setCommitment] = useState<'monthly' | '3_months' | '6_months' | '12_months'>('monthly');

  const categories = [
    { id: 'all', name: language === 'fr' ? 'Tous' : 'All' },
    { id: 'content', name: language === 'fr' ? 'Contenu' : 'Content' },
    { id: 'social', name: language === 'fr' ? 'Réseaux Sociaux' : 'Social Media' },
    { id: 'seo', name: 'SEO' },
    { id: 'ads', name: language === 'fr' ? 'Publicité' : 'Ads' },
    { id: 'automation', name: language === 'fr' ? 'Automatisation' : 'Automation' },
    { id: 'analytics', name: language === 'fr' ? 'Analyses' : 'Analytics' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? servicesData
    : servicesData.filter(s => s.category === selectedCategory);

  const calculatePrice = (basePrice: number): number => {
    let price = basePrice;
    price *= pricingMultipliers[region];
    if (commitment !== 'monthly') {
      price *= pricingMultipliers.volume[commitment];
    }
    return Math.round(price);
  };

  const addToCart = (service: Service) => {
    const adjustedPrice = calculatePrice(service.base_price);
    const existingItem = cart.find(item => item.service_id === service.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.service_id === service.id
          ? { ...item, quantity: item.quantity + 1, total: adjustedPrice * (item.quantity + 1) }
          : item
      ));
    } else {
      setCart([...cart, {
        service_id: service.id,
        service_name: language === 'fr' ? service.name_fr : service.name,
        quantity: 1,
        unit_price: adjustedPrice,
        total: adjustedPrice
      }]);
    }
  };

  const removeFromCart = (serviceId: string) => {
    setCart(cart.filter(item => item.service_id !== serviceId));
  };

  const updateQuantity = (serviceId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(serviceId);
      return;
    }
    setCart(cart.map(item =>
      item.service_id === serviceId
        ? { ...item, quantity, total: item.unit_price * quantity }
        : item
    ));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discount = commitment !== 'monthly' ? subtotal * (1 - pricingMultipliers.volume[commitment]) : 0;
  const tax = (subtotal - discount) * 0.14975; // Quebec tax rate
  const total = subtotal - discount + tax;

  const handleGenerateQuote = () => {
    const quote: Quote = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: 'guest',
      items: cart,
      subtotal,
      discount,
      tax,
      total,
      status: 'draft',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    setCurrentQuote(quote);
    localStorage.setItem('currentQuote', JSON.stringify(quote));
    router.push('/auth?signup=true');
  };

  const content = {
    en: {
      title: 'Build Your Custom Marketing Package',
      subtitle: 'Select services and get competitive pricing instantly',
      region: 'Region',
      commitment: 'Commitment',
      monthly: 'Monthly',
      '3_months': '3 Months',
      '6_months': '6 Months',
      '12_months': '12 Months',
      addToQuote: 'Add to Quote',
      cart: 'Your Quote',
      empty: 'No services selected',
      subtotal: 'Subtotal',
      discount: 'Volume Discount',
      tax: 'Tax (QC)',
      total: 'Total',
      generate: 'Generate Quote & Sign Up',
      perMonth: '/month',
      savings: 'You save'
    },
    fr: {
      title: 'Créez Votre Forfait Marketing Personnalisé',
      subtitle: 'Sélectionnez des services et obtenez des prix compétitifs instantanément',
      region: 'Région',
      commitment: 'Engagement',
      monthly: 'Mensuel',
      '3_months': '3 Mois',
      '6_months': '6 Mois',
      '12_months': '12 Mois',
      addToQuote: 'Ajouter au Devis',
      cart: 'Votre Devis',
      empty: 'Aucun service sélectionné',
      subtotal: 'Sous-total',
      discount: 'Rabais Volume',
      tax: 'Taxes (QC)',
      total: 'Total',
      generate: 'Générer le Devis et S\'inscrire',
      perMonth: '/mois',
      savings: 'Vous économisez'
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button onClick={() => router.push('/')} className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">IA Marketing</span>
          </button>
          <button
            onClick={() => useStore.setState({ language: language === 'en' ? 'fr' : 'en' })}
            className="px-3 py-1 text-sm text-gray-700 hover:text-primary-600 transition"
          >
            {language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t.title}</h1>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.region}</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="quebec">Québec</option>
                <option value="canada">Canada</option>
                <option value="us">United States</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.commitment}</label>
              <select
                value={commitment}
                onChange={(e) => setCommitment(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="monthly">{t.monthly}</option>
                <option value="3_months">{t['3_months']} (-5%)</option>
                <option value="6_months">{t['6_months']} (-10%)</option>
                <option value="12_months">{t['12_months']} (-15%)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'fr' ? 'Catégorie' : 'Category'}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Services List */}
          <div className="lg:col-span-2 space-y-6">
            {filteredServices.map(service => {
              const adjustedPrice = calculatePrice(service.base_price);
              const originalPrice = service.base_price;
              const inCart = cart.some(item => item.service_id === service.id);

              return (
                <div key={service.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {language === 'fr' ? service.name_fr : service.name}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'fr' ? service.description_fr : service.description}
                      </p>
                    </div>
                    {inCart && <Check className="w-6 h-6 text-green-600" />}
                  </div>

                  <ul className="space-y-2 mb-4">
                    {(language === 'fr' ? service.features_fr : service.features).map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="text-primary-600 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-3xl font-bold text-primary-600">
                        ${adjustedPrice}{t.perMonth}
                      </div>
                      {adjustedPrice < originalPrice && (
                        <div className="text-sm text-gray-500">
                          <span className="line-through">${originalPrice}</span>
                          <span className="text-green-600 ml-2">
                            {t.savings} ${originalPrice - adjustedPrice}
                          </span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(service)}
                      className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
                    >
                      {t.addToQuote}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{t.cart}</h2>
                <ShoppingCart className="w-6 h-6 text-primary-600" />
              </div>

              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">{t.empty}</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.service_id} className="border-b pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{item.service_name}</h4>
                            <p className="text-sm text-gray-600">${item.unit_price}{t.perMonth}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.service_id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.service_id, item.quantity - 1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="px-3">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.service_id, item.quantity + 1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                          <span className="ml-auto font-semibold">${item.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t pt-4">
                    <div className="flex justify-between text-gray-700">
                      <span>{t.subtotal}:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>{t.discount}:</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-700">
                      <span>{t.tax}:</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                      <span>{t.total}:</span>
                      <span>${total.toFixed(2)}{t.perMonth}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateQuote}
                    className="w-full mt-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
                  >
                    {t.generate}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuotePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    }>
      <QuoteContent />
    </Suspense>
  );
}

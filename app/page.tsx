'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { mockAuth } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { servicesData } from '@/lib/services-data';
import { Sparkles, TrendingUp, Zap, Shield, Globe, DollarSign } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { user, setUser, language } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = mockAuth.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      router.push('/dashboard');
    }
    setIsLoading(false);
  }, [setUser, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const content = {
    en: {
      hero: 'AI-Powered Digital Marketing Services',
      subtitle: 'Automated, Competitive, and Results-Driven',
      cta: 'Get Started',
      login: 'Sign In',
      features: 'Why Choose Our AI Marketing Platform',
      feature1Title: 'AI Automation',
      feature1Desc: 'Fully automated marketing workflows powered by advanced AI',
      feature2Title: 'Competitive Pricing',
      feature2Desc: 'Up to 30% below North American market rates',
      feature3Title: 'Fast Delivery',
      feature3Desc: 'Automated processes ensure rapid project completion',
      feature4Title: 'Secure Platform',
      feature4Desc: 'Electronic signatures and secure payment processing',
      feature5Title: 'Multi-Language',
      feature5Desc: 'Full support for English and French',
      feature6Title: 'Transparent Pricing',
      feature6Desc: 'Instant quotes with competitive market analysis',
      services: 'Our Services',
      servicesSubtitle: 'Comprehensive AI Marketing Solutions'
    },
    fr: {
      hero: 'Services de Marketing Digital Propulsés par IA',
      subtitle: 'Automatisé, Compétitif et Axé sur les Résultats',
      cta: 'Commencer',
      login: 'Se Connecter',
      features: 'Pourquoi Choisir Notre Plateforme Marketing IA',
      feature1Title: 'Automatisation IA',
      feature1Desc: 'Flux de travail marketing entièrement automatisés par IA avancée',
      feature2Title: 'Prix Compétitifs',
      feature2Desc: 'Jusqu\'à 30% sous les tarifs du marché nord-américain',
      feature3Title: 'Livraison Rapide',
      feature3Desc: 'Processus automatisés garantissant une réalisation rapide',
      feature4Title: 'Plateforme Sécurisée',
      feature4Desc: 'Signatures électroniques et traitement de paiement sécurisé',
      feature5Title: 'Multilingue',
      feature5Desc: 'Support complet en anglais et français',
      feature6Title: 'Tarification Transparente',
      feature6Desc: 'Devis instantanés avec analyse de marché compétitive',
      services: 'Nos Services',
      servicesSubtitle: 'Solutions Marketing IA Complètes'
    }
  };

  const t = content[language];

  const features = [
    { icon: Sparkles, title: t.feature1Title, desc: t.feature1Desc },
    { icon: DollarSign, title: t.feature2Title, desc: t.feature2Desc },
    { icon: Zap, title: t.feature3Title, desc: t.feature3Desc },
    { icon: Shield, title: t.feature4Title, desc: t.feature4Desc },
    { icon: Globe, title: t.feature5Title, desc: t.feature5Desc },
    { icon: TrendingUp, title: t.feature6Title, desc: t.feature6Desc },
  ];

  const categories = [
    { id: 'content', name: language === 'fr' ? 'Création de Contenu' : 'Content Creation' },
    { id: 'social', name: language === 'fr' ? 'Réseaux Sociaux' : 'Social Media' },
    { id: 'seo', name: 'SEO' },
    { id: 'ads', name: language === 'fr' ? 'Publicité' : 'Advertising' },
    { id: 'automation', name: language === 'fr' ? 'Automatisation' : 'Automation' },
    { id: 'analytics', name: language === 'fr' ? 'Analyses' : 'Analytics' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">IA Marketing</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => useStore.setState({ language: language === 'en' ? 'fr' : 'en' })}
              className="px-3 py-1 text-sm text-gray-700 hover:text-primary-600 transition"
            >
              {language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
            </button>
            <button
              onClick={() => router.push('/auth')}
              className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium transition"
            >
              {t.login}
            </button>
            <button
              onClick={() => router.push('/auth?signup=true')}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
            >
              {t.cta}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          {t.hero}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
          {t.subtitle}
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => router.push('/quote')}
            className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            {language === 'fr' ? 'Obtenir un Devis Gratuit' : 'Get Free Quote'}
          </button>
          <button
            onClick={() => router.push('/auth?signup=true')}
            className="px-8 py-4 bg-white text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition text-lg font-semibold"
          >
            {t.cta}
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          {t.features}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100"
            >
              <feature.icon className="w-12 h-12 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white/50 rounded-3xl">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          {t.services}
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          {t.servicesSubtitle}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const categoryServices = servicesData.filter(s => s.category === cat.id);
            const minPrice = Math.min(...categoryServices.map(s => s.base_price));

            return (
              <div
                key={cat.id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition border-2 border-transparent hover:border-primary-500 cursor-pointer"
                onClick={() => router.push(`/quote?category=${cat.id}`)}
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {cat.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {language === 'fr' ? 'À partir de' : 'Starting at'} <span className="text-2xl font-bold text-primary-600">${minPrice}</span>/
                  {language === 'fr' ? 'mois' : 'mo'}
                </p>
                <p className="text-sm text-gray-500">
                  {categoryServices.length} {language === 'fr' ? 'forfaits disponibles' : 'packages available'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-gradient-to-r from-primary-600 to-indigo-600 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">
            {language === 'fr' ? 'Prêt à Transformer Votre Marketing?' : 'Ready to Transform Your Marketing?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language === 'fr'
              ? 'Obtenez un devis instantané et commencez en quelques minutes'
              : 'Get an instant quote and start in minutes'}
          </p>
          <button
            onClick={() => router.push('/quote')}
            className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition text-lg font-semibold shadow-lg"
          >
            {language === 'fr' ? 'Obtenir un Devis Maintenant' : 'Get Quote Now'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
          <p>© 2025 IA Marketing Digital. {language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}</p>
        </div>
      </footer>
    </div>
  );
}

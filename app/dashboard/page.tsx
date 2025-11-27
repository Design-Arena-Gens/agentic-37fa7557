'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { mockAuth } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { Project, Contract, Quote } from '@/lib/types';
import { Sparkles, FileText, FolderOpen, CreditCard, Settings, LogOut, Plus, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser, projects, setProjects, language } = useStore();
  const [activeTab, setActiveTab] = useState<'projects' | 'quotes' | 'contracts'>('projects');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = mockAuth.getCurrentUser();
    if (!currentUser) {
      router.push('/auth');
      return;
    }
    setUser(currentUser);

    // Load mock data
    const storedQuote = localStorage.getItem('currentQuote');
    if (storedQuote) {
      // Convert quote to project
      const quote = JSON.parse(storedQuote);
      const mockProject: Project = {
        id: Math.random().toString(36).substr(2, 9),
        user_id: currentUser.id,
        quote_id: quote.id,
        title: 'New Marketing Campaign',
        description: 'AI-powered marketing services',
        status: 'pending',
        specifications: {},
        deliverables: quote.items.map((item: any) => item.service_name),
        timeline: {
          start_date: new Date().toISOString(),
          end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          milestones: []
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      setProjects([mockProject]);
      localStorage.removeItem('currentQuote');
    }

    setLoading(false);
  }, [setUser, setProjects, router]);

  const handleSignOut = async () => {
    await mockAuth.signOut();
    setUser(null);
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const content = {
    en: {
      dashboard: 'Dashboard',
      welcome: 'Welcome back',
      projects: 'Projects',
      quotes: 'Quotes',
      contracts: 'Contracts',
      newProject: 'New Project',
      viewAll: 'View All',
      pending: 'Pending',
      inProgress: 'In Progress',
      completed: 'Completed',
      noProjects: 'No projects yet',
      noQuotes: 'No quotes yet',
      noContracts: 'No contracts yet',
      createQuote: 'Create New Quote',
      viewDetails: 'View Details',
      signContract: 'Sign Contract',
      makePayment: 'Make Payment',
      signOut: 'Sign Out'
    },
    fr: {
      dashboard: 'Tableau de Bord',
      welcome: 'Bon retour',
      projects: 'Projets',
      quotes: 'Devis',
      contracts: 'Contrats',
      newProject: 'Nouveau Projet',
      viewAll: 'Voir Tout',
      pending: 'En Attente',
      inProgress: 'En Cours',
      completed: 'Terminé',
      noProjects: 'Aucun projet pour le moment',
      noQuotes: 'Aucun devis pour le moment',
      noContracts: 'Aucun contrat pour le moment',
      createQuote: 'Créer un Nouveau Devis',
      viewDetails: 'Voir Détails',
      signContract: 'Signer le Contrat',
      makePayment: 'Effectuer le Paiement',
      signOut: 'Déconnexion'
    }
  };

  const t = content[language];

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button onClick={() => router.push('/')} className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">IA Marketing</span>
          </button>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => useStore.setState({ language: language === 'en' ? 'fr' : 'en' })}
              className="px-3 py-1 text-sm text-gray-700 hover:text-primary-600 transition"
            >
              {language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-red-600 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.signOut}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {t.welcome}, {user?.name}!
          </h1>
          <p className="text-xl text-gray-600">{t.dashboard}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <FolderOpen className="w-8 h-8 text-primary-600" />
              <span className="text-3xl font-bold text-gray-900">{projects.length}</span>
            </div>
            <p className="text-gray-600">{t.projects}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-green-600" />
              <span className="text-3xl font-bold text-gray-900">0</span>
            </div>
            <p className="text-gray-600">{t.quotes}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-bold text-gray-900">0</span>
            </div>
            <p className="text-gray-600">{t.contracts}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <CreditCard className="w-8 h-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">$0</span>
            </div>
            <p className="text-gray-600">{language === 'fr' ? 'Total Dépensé' : 'Total Spent'}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'projects'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.projects}
              </button>
              <button
                onClick={() => setActiveTab('quotes')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'quotes'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.quotes}
              </button>
              <button
                onClick={() => setActiveTab('contracts')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'contracts'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.contracts}
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'projects' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{t.projects}</h2>
                  <button
                    onClick={() => router.push('/quote')}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.newProject}</span>
                  </button>
                </div>

                {projects.length === 0 ? (
                  <div className="text-center py-12">
                    <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">{t.noProjects}</p>
                    <button
                      onClick={() => router.push('/quote')}
                      className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                    >
                      {t.createQuote}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.map(project => (
                      <div
                        key={project.id}
                        className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition cursor-pointer"
                        onClick={() => router.push(`/project/${project.id}`)}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">
                              {project.title}
                            </h3>
                            <p className="text-gray-600">{project.description}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              statusColors[project.status]
                            }`}
                          >
                            {project.status === 'in_progress' ? t.inProgress : (project.status === 'pending' ? t.pending : t.completed)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            {new Date(project.created_at).toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-US')}
                          </div>
                          <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700">
                            <span>{t.viewDetails}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'quotes' && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">{t.noQuotes}</p>
                <button
                  onClick={() => router.push('/quote')}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  {t.createQuote}
                </button>
              </div>
            )}

            {activeTab === 'contracts' && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">{t.noContracts}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

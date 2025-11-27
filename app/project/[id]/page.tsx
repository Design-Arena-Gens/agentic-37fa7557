'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { mockAuth } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { Project, Contract } from '@/lib/types';
import { Sparkles, FileText, Download, CheckCircle, Clock, AlertCircle, CreditCard } from 'lucide-react';
import SignatureCanvas from 'react-signature-canvas';

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const { user, setUser, projects, language } = useStore();
  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'contract' | 'payment'>('overview');
  const [signatureRef, setSignatureRef] = useState<SignatureCanvas | null>(null);
  const [isSigned, setIsSigned] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  useEffect(() => {
    const currentUser = mockAuth.getCurrentUser();
    if (!currentUser) {
      router.push('/auth');
      return;
    }
    setUser(currentUser);

    // Find project
    const foundProject = projects.find(p => p.id === params.id);
    if (foundProject) {
      setProject(foundProject);
    }
  }, [params.id, projects, setUser, router]);

  const handleSignContract = () => {
    if (signatureRef && !signatureRef.isEmpty()) {
      setIsSigned(true);
      const signatureData = signatureRef.toDataURL();
      // Save signature
      localStorage.setItem(`contract-signature-${project?.id}`, signatureData);
    }
  };

  const handleClearSignature = () => {
    if (signatureRef) {
      signatureRef.clear();
    }
  };

  const handlePayment = () => {
    // Mock payment processing
    setPaymentComplete(true);
    // In production, integrate Stripe here
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const content = {
    en: {
      overview: 'Overview',
      contract: 'Contract',
      payment: 'Payment',
      projectDetails: 'Project Details',
      status: 'Status',
      startDate: 'Start Date',
      endDate: 'End Date',
      deliverables: 'Deliverables',
      specifications: 'Specifications',
      timeline: 'Timeline',
      milestones: 'Milestones',
      contractTerms: 'Contract Terms',
      signBelow: 'Sign below to accept the contract terms',
      clear: 'Clear',
      sign: 'Sign Contract',
      signed: 'Contract Signed',
      downloadContract: 'Download Contract',
      paymentInfo: 'Payment Information',
      amount: 'Amount',
      payNow: 'Pay Now',
      paymentSuccess: 'Payment Successful!',
      processing: 'Processing...',
      pending: 'Pending',
      inProgress: 'In Progress',
      completed: 'Completed',
      backToDashboard: 'Back to Dashboard'
    },
    fr: {
      overview: 'Aperçu',
      contract: 'Contrat',
      payment: 'Paiement',
      projectDetails: 'Détails du Projet',
      status: 'Statut',
      startDate: 'Date de Début',
      endDate: 'Date de Fin',
      deliverables: 'Livrables',
      specifications: 'Spécifications',
      timeline: 'Calendrier',
      milestones: 'Jalons',
      contractTerms: 'Conditions du Contrat',
      signBelow: 'Signez ci-dessous pour accepter les conditions du contrat',
      clear: 'Effacer',
      sign: 'Signer le Contrat',
      signed: 'Contrat Signé',
      downloadContract: 'Télécharger le Contrat',
      paymentInfo: 'Informations de Paiement',
      amount: 'Montant',
      payNow: 'Payer Maintenant',
      paymentSuccess: 'Paiement Réussi!',
      processing: 'Traitement...',
      pending: 'En Attente',
      inProgress: 'En Cours',
      completed: 'Terminé',
      backToDashboard: 'Retour au Tableau de Bord'
    }
  };

  const t = content[language];

  const contractText = language === 'fr' ? `
CONTRAT DE SERVICES MARKETING DIGITAL

Ce contrat est conclu entre le Client et IA Marketing Digital.

SERVICES:
${project.deliverables.map(d => `- ${d}`).join('\n')}

CONDITIONS:
1. Les services seront fournis conformément aux spécifications convenues
2. Le paiement est dû mensuellement à l'avance
3. Soit la partie peut résilier avec un préavis de 30 jours
4. Tous les livrables sont la propriété du Client une fois payés
5. IA Marketing Digital conserve tous les droits sur sa technologie propriétaire

CONFIDENTIALITÉ:
Toutes les informations sont strictement confidentielles.

LIMITATION DE RESPONSABILITÉ:
La responsabilité est limitée au montant payé pour les services.

En signant ce contrat, vous acceptez tous les termes et conditions énoncés ci-dessus.
` : `
DIGITAL MARKETING SERVICES AGREEMENT

This agreement is between Client and IA Marketing Digital.

SERVICES:
${project.deliverables.map(d => `- ${d}`).join('\n')}

TERMS:
1. Services will be provided according to agreed specifications
2. Payment is due monthly in advance
3. Either party may terminate with 30 days notice
4. All deliverables are Client's property once paid for
5. IA Marketing Digital retains all rights to proprietary technology

CONFIDENTIALITY:
All information is strictly confidential.

LIMITATION OF LIABILITY:
Liability is limited to the amount paid for services.

By signing this agreement, you accept all terms and conditions stated above.
`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button onClick={() => router.push('/dashboard')} className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">IA Marketing</span>
          </button>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            ← {t.backToDashboard}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{project.title}</h1>

        {/* Progress Indicators */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${isSigned ? 'text-green-600' : 'text-gray-400'}`}>
                {isSigned ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                <span className="font-medium">{t.contract}</span>
              </div>
              <div className="w-24 h-1 bg-gray-200">
                <div className={`h-full ${isSigned ? 'bg-green-600' : 'bg-gray-200'}`}></div>
              </div>
              <div className={`flex items-center space-x-2 ${paymentComplete ? 'text-green-600' : 'text-gray-400'}`}>
                {paymentComplete ? <CheckCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                <span className="font-medium">{t.payment}</span>
              </div>
              <div className="w-24 h-1 bg-gray-200">
                <div className={`h-full ${paymentComplete ? 'bg-green-600' : 'bg-gray-200'}`}></div>
              </div>
              <div className={`flex items-center space-x-2 ${paymentComplete ? 'text-blue-600' : 'text-gray-400'}`}>
                <AlertCircle className="w-6 h-6" />
                <span className="font-medium">{t.inProgress}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'overview'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.overview}
              </button>
              <button
                onClick={() => setActiveTab('contract')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'contract'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.contract}
              </button>
              <button
                onClick={() => setActiveTab('payment')}
                className={`py-4 border-b-2 transition ${
                  activeTab === 'payment'
                    ? 'border-primary-600 text-primary-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.payment}
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.projectDetails}</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t.status}</label>
                      <div className="text-lg">
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                          {project.status === 'in_progress' ? t.inProgress : (project.status === 'pending' ? t.pending : t.completed)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t.startDate}</label>
                      <p className="text-lg text-gray-900">
                        {new Date(project.timeline.start_date).toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-US')}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{t.deliverables}</h3>
                  <ul className="space-y-2">
                    {project.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-primary-600 mr-2 mt-0.5" />
                        <span className="text-gray-700">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            )}

            {activeTab === 'contract' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">{t.contractTerms}</h2>

                <div className="bg-gray-50 rounded-lg p-6 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700">
                    {contractText}
                  </pre>
                </div>

                {!isSigned ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.signBelow}
                      </label>
                      <div className="border-2 border-gray-300 rounded-lg bg-white">
                        <SignatureCanvas
                          ref={(ref) => setSignatureRef(ref)}
                          canvasProps={{
                            className: 'signature-canvas w-full h-48'
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={handleClearSignature}
                        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                      >
                        {t.clear}
                      </button>
                      <button
                        onClick={handleSignContract}
                        className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
                      >
                        {t.sign}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                      <div>
                        <h3 className="text-xl font-semibold text-green-900">{t.signed}</h3>
                        <p className="text-green-700">{new Date().toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-US')}</p>
                      </div>
                    </div>
                    <button className="mt-4 flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                      <Download className="w-4 h-4" />
                      <span>{t.downloadContract}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">{t.paymentInfo}</h2>

                {!isSigned ? (
                  <div className="bg-yellow-50 border-2 border-yellow-500 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="w-8 h-8 text-yellow-600" />
                      <p className="text-yellow-900">
                        {language === 'fr'
                          ? 'Veuillez signer le contrat avant de procéder au paiement'
                          : 'Please sign the contract before proceeding with payment'}
                      </p>
                    </div>
                  </div>
                ) : !paymentComplete ? (
                  <div className="max-w-md">
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-700">{t.amount}:</span>
                        <span className="text-3xl font-bold text-gray-900">$1,299.00</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {language === 'fr' ? 'Paiement mensuel récurrent' : 'Recurring monthly payment'}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {language === 'fr' ? 'Numéro de carte' : 'Card Number'}
                        </label>
                        <input
                          type="text"
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {language === 'fr' ? 'Expiration' : 'Expiry'}
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          />
                        </div>
                      </div>
                      <button
                        onClick={handlePayment}
                        className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold flex items-center justify-center space-x-2"
                      >
                        <CreditCard className="w-5 h-5" />
                        <span>{t.payNow}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                      <div>
                        <h3 className="text-xl font-semibold text-green-900">{t.paymentSuccess}</h3>
                        <p className="text-green-700">
                          {language === 'fr'
                            ? 'Votre projet va démarrer sous peu'
                            : 'Your project will begin shortly'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

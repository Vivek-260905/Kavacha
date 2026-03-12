import { Link } from 'react-router-dom';
import { Shield, ArrowRight, ShieldAlert, Lock, Smartphone } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-kavach-50 to-white dark:from-dark-bg dark:to-dark-bg">
        <div className="mb-6 p-4 bg-kavach-100 dark:bg-kavach-900/30 rounded-full inline-block">
          <Shield className="h-16 w-16 text-kavach-600 dark:text-kavach-500" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          Real-Time Scam Shield
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10">
          Protect yourself from phishing links, fake UPI requests, and social engineering scams.
        </p>
        
        <Link to="/language" className="btn-primary text-lg px-8 py-4 w-full md:w-auto hover:scale-105 transform">
          Start Protection
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>

      {/* Features Outline */}
      <section className="py-16 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-dark-border px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
              <ShieldAlert size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Message Analysis</h3>
            <p className="text-gray-600 dark:text-gray-400">Detect urgency tactics and fake authorities instantly.</p>
          </div>
          <div className="p-6">
            <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
              <Lock size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Safe Links</h3>
            <p className="text-gray-600 dark:text-gray-400">Check URLs before clicking to avoid phishing sites.</p>
          </div>
          <div className="p-6">
            <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
              <Smartphone size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">UPI Protection</h3>
            <p className="text-gray-600 dark:text-gray-400">Verify collect requests before entering your PIN.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

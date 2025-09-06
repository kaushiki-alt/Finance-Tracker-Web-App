import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      {/* Background SVG */}
      <svg xmlns="http://www.w3.org/2000/svg"
        className='absolute inset-0 w-full h-full opacity-50' 
        viewBox="0 0 1728 1117" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M-24 223.973C98.5025 65.0352 444.254 -184.48 847.241 88.9612C1350.97 430.762 1692.45 -199.291 1783.27 156.752C1874.08 512.795 1010.71 505.389 1340.08 762.31C1603.57 967.846 967.523 1099.74 616.565 1140" stroke="#6C6C6C" strokeWidth="2" strokeDasharray="12 12"/>
      </svg>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-4xl mx-auto text-center">
          
          {/* Hero Section */}
          <div className="mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-2">
              Welcome to the <Image 
                                src="/logo.svg" 
                                alt="logo" 
                                width={200} 
                                height= {200}
                                priority
                                className="inline-block align-middle ml-2" 
                              />
            </h1>
            
            <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Your comprehensive finance tracking solution. Manage your money, track expenses, and achieve your financial goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/login" 
                className="px-8 py-3 rounded-lg border-2 border-cta-primary text-cta-primary font-semibold hover:bg-cta-primary hover:text-gray4 transition-all duration-200"
              >
                Sign in
              </Link>
              <Link 
                href="/Register" 
                className="px-8 py-3 rounded-lg border-2 border-cta-secondary text-cta-secondary font-semibold hover:bg-cta-secondary hover:text-gray4 transition-all duration-200"
              >
                Sign up
              </Link>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-bg-card p-6 rounded-lg border border-border-fields">
              <div className="w-12 h-12 bg-cta-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-cta-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Track Expenses</h3>
              <p className="text-sm text-text-secondary">Monitor your spending habits and categorize expenses.</p>
            </div>

            <div className="bg-bg-card p-6 rounded-lg border border-border-fields">
              <div className="w-12 h-12 bg-cta-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-cta-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Visual Analytics</h3>
              <p className="text-sm text-text-secondary">Beautiful charts to visualize your financial progress.</p>
            </div>

            <div className="bg-bg-card p-6 rounded-lg border border-border-fields">
              <div className="w-12 h-12 bg-cta-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-cta-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Budget Planning</h3>
              <p className="text-sm text-text-secondary">Set budgets and track your financial goals.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
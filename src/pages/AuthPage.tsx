import { motion } from 'framer-motion';
import { LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';

function AuthPage(): JSX.Element {
  const location = useLocation();
  const isSignup = location.pathname === '/signup';

  return (
    <PageTransition className="content-shell">
      <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
        <motion.section
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel overflow-hidden bg-slate-900 px-6 py-8 text-white dark:bg-white dark:text-ink sm:px-8"
        >
          <p className="eyebrow !text-white/60 dark:!text-slate-500">Membership</p>
          <h1 className="mt-4 font-display text-4xl font-semibold">A calm, premium account experience.</h1>
          <p className="mt-4 text-sm leading-8 text-white/75 dark:text-slate-600">
            Keep track of orders, save favorite products, and unlock early access to limited releases with a polished login and signup flow.
          </p>

          <div className="mt-10 space-y-4">
            {[
              'Wishlist and personalized product recommendations',
              'Faster checkout and stored shipping details',
              'Exclusive notifications for new drops and members-only edits'
            ].map((item) => (
              <div key={item} className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 dark:border-slate-200/80 dark:bg-slate-50">
                {item}
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-6 sm:p-8">
          <div className="inline-flex rounded-full border border-slate-300/80 bg-white/80 p-1 dark:border-white/10 dark:bg-white/5">
            <Link
              to="/login"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                !isSignup ? 'bg-accent text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                isSignup ? 'bg-accent text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Sign up
            </Link>
          </div>

          <h2 className="mt-8 font-display text-4xl text-slate-900 dark:text-white">
            {isSignup ? 'Create your Northstar account' : 'Welcome back to Northstar'}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {isSignup
              ? 'Use this UI shell for sign-up forms, email verification, and social auth providers.'
              : 'Use this UI shell for secure sign-in, forgot password, and account recovery flows.'}
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            {isSignup ? (
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  aria-label="Full name"
                  placeholder="Full name"
                  className="w-full rounded-2xl border border-slate-300/80 bg-white/80 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            ) : null}
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                aria-label="Email address"
                placeholder="Email address"
                className="w-full rounded-2xl border border-slate-300/80 bg-white/80 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                aria-label="Password"
                placeholder="Password"
                className="w-full rounded-2xl border border-slate-300/80 bg-white/80 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
            {isSignup ? (
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  aria-label="Confirm password"
                  placeholder="Confirm password"
                  className="w-full rounded-2xl border border-slate-300/80 bg-white/80 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            ) : null}
            <button type="submit" className="button-primary w-full">
              {isSignup ? 'Create account' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            {isSignup ? 'Already have an account?' : 'New here?'}{' '}
            <Link to={isSignup ? '/login' : '/signup'} className="font-semibold text-accent">
              {isSignup ? 'Login instead' : 'Create an account'}
            </Link>
          </p>
        </motion.section>
      </div>
    </PageTransition>
  );
}

export default AuthPage;

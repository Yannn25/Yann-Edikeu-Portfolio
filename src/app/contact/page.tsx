'use client';

import { useActionState, useState } from 'react';
import { useTranslations } from 'next-intl';
import { submitContact } from '@/actions/contact';
import { Code, Briefcase, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const initialState = {
  success: false,
  error: undefined as string | undefined,
};

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  
  // Basic client validation
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });

  const handleValidate = (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    let valid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!name) {
      newErrors.name = t('form.validationName');
      valid = false;
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = t('form.validationEmail');
      valid = false;
    }
    if (!message) {
      newErrors.message = t('form.validationMessage');
      valid = false;
    }

    setErrors(newErrors);
    
    if (!valid) {
      e.preventDefault();
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-5xl font-dongle mb-6">{t('title')}</h1>
        <p className="text-xl mb-12 text-slate-600 dark:text-slate-300">
          {t('description')}
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            {state.success ? (
              <div className="p-6 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg">
                <h3 className="font-dongle text-3xl mb-2">{t('form.successTitle')}</h3>
                <p>{t('form.successMessage')}</p>
              </div>
            ) : (
              <form action={formAction} onSubmit={handleValidate} className="space-y-6">
                {/* Honeypot */}
                <input type="hidden" name="botcheck" style={{ display: 'none' }} />

                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t('form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    disabled={isPending}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t('form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    disabled={isPending}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    {t('form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-2 border rounded-md dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    disabled={isPending}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                {state.error && (
                  <div className="text-red-500 text-sm">
                    {t('form.errorTitle')}: {t('form.errorMessage')}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors w-full disabled:opacity-50"
                >
                  {isPending ? t('form.submitting') : t('form.submit')}
                </button>
              </form>
            )}
          </div>

          {/* Social Links */}
          <div className="space-y-8">
            <h2 className="text-3xl font-dongle mb-6">{t('linksTitle')}</h2>
            <div className="flex flex-col space-y-4">
              <a
                href="https://github.com/Yann-Edikeu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-lg hover:text-blue-500 transition-colors"
              >
                <Code size={24} />
                <span>{t('links.github')}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/yann-edikeu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-lg hover:text-blue-500 transition-colors"
              >
                <Briefcase size={24} />
                <span>{t('links.linkedin')}</span>
              </a>
              <a
                href="mailto:contact@yannedikeu.com"
                className="flex items-center space-x-3 text-lg hover:text-blue-500 transition-colors"
              >
                <Mail size={24} />
                <span>{t('links.email')}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import React from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';

const ReloadPrompt = () => {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r: ServiceWorkerRegistration | undefined) {
      console.log('SW Registered: ' + r);
    },
    onRegisterError(error: any) {
      console.log('SW registration error', error);
    },
  });

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  return (
    <AnimatePresence>
      {(offlineReady || needRefresh) && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 md:left-auto md:right-8 md:w-80 z-[110]"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-4">
            <div className="flex items-start space-x-3">
              <div className="bg-orange-100 p-2 rounded-xl">
                <RefreshCw size={20} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900">
                  {offlineReady ? 'App ready for offline' : 'New version available!'}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {offlineReady 
                    ? 'You can now use Instaxbot without an internet connection.' 
                    : 'A new update is ready to be installed for a better experience.'}
                </p>
              </div>
              <button onClick={close} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>
            
            {needRefresh && (
              <button
                onClick={() => updateServiceWorker(true)}
                className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-orange-200"
              >
                Reload & Update
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReloadPrompt;

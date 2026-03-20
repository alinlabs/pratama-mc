import React, { useEffect } from 'react';
import { Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Form from './Form';

export default function FormContainer({ eventData, isFormRoute = false }: { eventData: any, isFormRoute?: boolean }) {
  const navigate = useNavigate();

  // Prevent scrolling on body when modal is open
  useEffect(() => {
    if (isFormRoute) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFormRoute]);

  const handleClose = () => {
    if (eventData?.slug) {
      navigate(`/${eventData.slug}`);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      {/* Floating Edit Button */}
      {!isFormRoute && (
        <button 
          onClick={() => navigate(`/form/${eventData.slug}`)}
          className="floating-action-btn fixed bottom-6 right-6 p-4 bg-stone-900 text-white rounded-full shadow-lg hover:bg-black transition-colors z-50 flex items-center justify-center"
          title="Edit Data Klien"
        >
          <Pencil className="w-6 h-6" />
        </button>
      )}

      {/* Fullpage Form */}
      <AnimatePresence>
        {isFormRoute && (
          <div className="fixed inset-0 z-[100] flex flex-col">
            {/* Video Background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-0"
            >
              <video 
                src="https://cdn.pixabay.com/video/2022/03/12/110492-689510263_tiny.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover"
              />
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            </motion.div>

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
              className="relative z-10 flex-1 flex flex-col h-full overflow-hidden"
            >
              <Form eventData={eventData} onClose={handleClose} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

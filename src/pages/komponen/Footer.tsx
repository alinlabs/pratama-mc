import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-stone-200 bg-stone-50 text-center mt-auto">
      <div className="text-xl font-bold tracking-tight mb-4">Pratama MC</div>
      <p className="text-stone-500 text-sm">© {new Date().getFullYear()} Alvareza Hilka Pratama. Hak cipta dilindungi undang-undang.</p>
    </footer>
  );
}

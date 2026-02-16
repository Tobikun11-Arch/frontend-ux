'use client';

import {useState} from 'react';
import AccessibleModal from '@/components/AccessibleModal';

export default function Accessibility() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)} className="text-white font-semibold py-2 px-4 border-2 bg-orange-500 hover:bg-orange-700">
        Open
      </button>
      <AccessibleModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
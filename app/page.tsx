'use client';

import {useState} from 'react';
import AccessibleModal from '@/components/AccessibleModal';

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)} className="text-black">
        Open
      </button>
      <AccessibleModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}

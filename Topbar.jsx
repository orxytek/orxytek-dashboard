'use client';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function Topbar(){
  const router = useRouter();

  async function logout(){
    await supabase.auth.signOut();
    router.push('/login');
  }

  return (
    <header className="h-14 border-b flex items-center justify-between px-4 sticky top-0 bg-white/70 backdrop-blur z-10">
      <div className="font-medium">Orxytek Dashboard</div>
      <button onClick={logout} className="text-sm px-3 py-1.5 rounded-lg border hover:bg-orx-gray">
        Log out
      </button>
    </header>
  );
}
import Link from "next/link";

export default function Home() {
  return (  
    <div className="h-screen flex justify-center items-center">
      <Link href="/frontend-ux" className="border bg-orange-500 py-2 px-4 text-white font-semibold">
        FrontendUx Documentation
      </Link>
    </div>
  );
}
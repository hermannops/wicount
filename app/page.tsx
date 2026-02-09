import { SignInButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8 text-blue-600">wicount</h1>
      
      {/* Si l'utilisateur n'est pas connecté */}
      <SignedOut>
        <SignInButton mode="modal">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold">
            Se connecter / S'inscrire
          </button>
        </SignInButton>
      </SignedOut>

      {/* Si l'utilisateur est connecté */}
      <SignedIn>
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl">Bienvenue sur wicount !</p>
          <UserButton afterSignOutUrl="/" />
        </div>
      </SignedIn>
    </main>
  );
}
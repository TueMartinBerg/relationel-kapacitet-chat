import Chat from "@/components/Chat";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Joint Action Chat
            </h1>
            <p className="text-gray-600">
              Din assistent i arbejdet med relationel kapacitet
            </p>
          </header>
          <Chat />
        </div>
      </div>
    </main>
  );
}

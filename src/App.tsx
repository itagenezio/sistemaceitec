function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-primary mb-4 animate-fade-in">
                    Sistema CEITEC - Deploy Test
                </h1>
                <p className="text-lg animate-slide-in-up">
                    ✅ Tailwind CSS v4 está funcionando corretamente!
                </p>
                <p className="text-lg mt-2 animate-slide-in-up">
                    ✅ tw-animate-css está funcionando (veja as animações)!
                </p>
                <div className="mt-8 p-6 bg-primary/10 rounded-lg animate-bounce-in">
                    <p className="font-semibold">Próximos passos:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Migrar componentes do backup</li>
                        <li>Configurar Supabase</li>
                        <li>Fazer deploy no Vercel</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default App

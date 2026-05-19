import Link from "next/link"

export default function Header() {
    return (
        <header style={{ borderBottom: `2px solid var(--border)` }} className="w-screen p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
                <div style={{ background: `var(--primary)` }} className="w-10 h-10 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">📊</span>
                </div>
                <h1 style={{ color: `var(--primary)` }} className="text-3xl font-bold">IoT Manager</h1>
            </div>
            <nav className="flex gap-6">
                <Link 
                    href="/" 
                    style={{ color: `var(--foreground)` }}
                    className="px-4 py-2 rounded-lg font-medium transition-all hover:bg-opacity-10 hover:bg-blue-500"
                >
                    👥 Usuários
                </Link>
                <Link 
                    href="/equipamentos" 
                    style={{ color: `var(--foreground)` }}
                    className="px-4 py-2 rounded-lg font-medium transition-all hover:bg-opacity-10 hover:bg-blue-500"
                >
                    🖥️ Equipamentos
                </Link>
            </nav>
        </header>
    )
}
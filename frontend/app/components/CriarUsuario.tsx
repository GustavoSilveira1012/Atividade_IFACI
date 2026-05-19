"use client"
import { useState, ChangeEvent } from "react"

interface Props {
    onCriado?: () => void
}

export default function CriarUsuario({ onCriado }: Props) {
    const [novoUsuario, setNovoUsuario] = useState({
        nome_completo: "",
        email: "",
        senha: ""
    })
    const [carregando, setCarregando] = useState(false)

    const pegaInfo = (e: ChangeEvent<HTMLInputElement>, where: string) => {
        const value = e.target.value

        if (where === "nome") {
            setNovoUsuario({ ...novoUsuario, nome_completo: value })
        } else if (where === "email") {
            setNovoUsuario({ ...novoUsuario, email: value })
        } else {
            setNovoUsuario({ ...novoUsuario, senha: value })
        }
    }

    const criarUsuario = async () => {
        if (!novoUsuario.nome_completo || !novoUsuario.email || !novoUsuario.senha) {
            alert("Preencha todos os campos!")
            return
        }

        setCarregando(true)
        const url = 'http://localhost:8080/novoUsuario'
        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoUsuario)
            })
            const resposta_json = await resposta.json()
            console.log(resposta_json)
            alert("✅ Usuário criado com sucesso!")
            setNovoUsuario({ nome_completo: "", email: "", senha: "" })
            if (onCriado) onCriado()
        } catch (error) {
            console.log(error)
            alert("❌ Erro ao criar usuário")
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div 
            style={{ 
                background: `var(--background)`,
                border: `1px solid var(--border)`,
                color: `var(--foreground)`
            }} 
            className="w-[50vw] flex flex-col gap-4 rounded-xl max-h-fit p-6 shadow-md"
        >
            <div className="flex items-center gap-2">
                <span className="text-2xl">➕</span>
                <h2 className="text-xl font-bold">Novo Usuário</h2>
            </div>

            <input
                type="text"
                placeholder="Nome Completo"
                value={novoUsuario.nome_completo}
                onChange={(e) => { pegaInfo(e, "nome") }}
                style={{ 
                    background: `var(--background)`,
                    borderColor: `var(--border)`,
                    color: `var(--foreground)`
                }}
                className="p-3 rounded-lg border transition-all focus:border-blue-500"
            />
            <input
                type="email"
                placeholder="seu.email@exemplo.com"
                value={novoUsuario.email}
                onChange={(e) => { pegaInfo(e, "email") }}
                style={{ 
                    background: `var(--background)`,
                    borderColor: `var(--border)`,
                    color: `var(--foreground)`
                }}
                className="p-3 rounded-lg border transition-all focus:border-blue-500"
            />
            <input
                type="password"
                placeholder="Crie uma senha segura"
                value={novoUsuario.senha}
                onChange={(e) => { pegaInfo(e, "senha") }}
                style={{ 
                    background: `var(--background)`,
                    borderColor: `var(--border)`,
                    color: `var(--foreground)`
                }}
                className="p-3 rounded-lg border transition-all focus:border-blue-500"
            />

            <button
                onClick={criarUsuario}
                disabled={carregando}
                style={{ 
                    background: `var(--primary)`,
                    color: `white`
                }}
                className="py-3 px-4 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50"
            >
                {carregando ? "Criando..." : "Criar Usuário"}
            </button>
        </div>
    )
}

"use client"
import { useState, ChangeEvent } from "react"

interface Props {
    onCriado?: () => void
}

export default function CriarEquipamento({ onCriado }: Props) {
    const [novoEquipamento, setNovoEquipamento] = useState({
        nome: ""
    })
    const [carregando, setCarregando] = useState(false)

    const pegaInfo = (e: ChangeEvent<HTMLInputElement>) => {
        setNovoEquipamento({ nome: e.target.value })
    }

    const criarEquipamento = async () => {
        if (!novoEquipamento.nome.trim()) {
            alert("Digite o nome do equipamento!")
            return
        }

        setCarregando(true)
        const url = "http://localhost:8080/equipamentos"
        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoEquipamento)
            })
            const resposta_json = await resposta.json()
            alert(resposta_json.msg)
            setNovoEquipamento({ nome: "" })
            if (onCriado) onCriado()
        }
        catch (erro) {
            console.log(erro)
            alert("Erro ao criar equipamento")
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
                <span className="text-2xl">🖥️</span>
                <h2 className="text-xl font-bold">Novo Equipamento</h2>
            </div>

            <input
                type="text"
                placeholder="Nome do equipamento"
                value={novoEquipamento.nome}
                onChange={(e) => pegaInfo(e)}
                style={{ 
                    background: `var(--background)`,
                    borderColor: `var(--border)`,
                    color: `var(--foreground)`
                }}
                className="p-3 rounded-lg border transition-all focus:border-blue-500"
            />

            <button
                onClick={criarEquipamento}
                disabled={carregando}
                style={{ 
                    background: `var(--primary)`,
                    color: `white`
                }}
                className="py-3 px-4 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50"
            >
                {carregando ? "Criando..." : "Criar Equipamento"}
            </button>
        </div>
    )
}
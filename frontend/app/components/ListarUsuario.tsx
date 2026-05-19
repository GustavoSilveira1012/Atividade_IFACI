"use client"
import { useState, useEffect, useRef, ChangeEvent, useImperativeHandle, forwardRef } from "react"

export interface ListarUsuarioRef {
    refresh: () => void
}

const ListarUsuario = forwardRef<ListarUsuarioRef>(function ListarUsuario(_, ref) {
    const [usuarios, setUsuarios] = useState([{
        id: 0,
        nome_completo: "",
        email: "",
        senha: ""
    }])
    const [novoUsuario, setNovoUsuario] = useState({
        nome_completo: "",
        email: "",
        senha: ""
    })
    const [modalAberto, setModalAberto] = useState(false)
    const userId = useRef(0)

    const pegaInfoBackend = async () => {
        const url = "http://localhost:8080/usuarios"
        try {
            const resposta = await fetch(url)
            const resposta_json = await resposta.json()
            setUsuarios(resposta_json)
        } catch (erro) {
            console.log(erro)
        }
    }

    useImperativeHandle(ref, () => ({
        refresh: pegaInfoBackend
    }))

    const deletaUsuario = async (id: number) => {
        if (!confirm("Tem certeza que deseja deletar este usuário?")) return
        
        const url = `http://localhost:8080/usuarios/${id}`
        try {
            const resposta = await fetch(url, { method: "DELETE" })
            const resposta_json = await resposta.json()
            alert(resposta_json.msg)
            pegaInfoBackend()
        } catch (erro) {
            console.log(erro)
        }
    }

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

    const editarUsuario = async (id: number) => {
        const url = `http://localhost:8080/usuarios/${id}`
        try {
            const resposta = await fetch(url, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoUsuario)
            })
            const resposta_json = await resposta.json()
            alert(resposta_json.msg)
            setNovoUsuario({ nome_completo: "", email: "", senha: "" })
            pegaInfoBackend()
        } catch (erro) {
            alert("Erro ao editar o usuário")
        }
    }

    useEffect(() => {
        pegaInfoBackend()
    }, [])

    return (
        <div 
            style={{ 
                background: `var(--background)`,
                border: `1px solid var(--border)`,
                color: `var(--foreground)`
            }}
            className="w-[50vw] max-h-[88vh] overflow-y-auto rounded-xl flex flex-col gap-4 p-6 shadow-md"
        >
            <div className="flex items-center gap-2 sticky top-0 bg-inherit pb-4">
                <span className="text-2xl">👥</span>
                <h2 className="text-xl font-bold">Usuários ({usuarios.length})</h2>
            </div>

            {usuarios.length === 0 ? (
                <div className="text-center py-8" style={{ color: `var(--text-secondary)` }}>
                    <p className="text-lg">Nenhum usuário cadastrado</p>
                </div>
            ) : (
                usuarios.map((usuario, idx) => {
                    return (
                        <div 
                            key={idx} 
                            style={{ 
                                background: `var(--background)`,
                                borderColor: `var(--border)`
                            }}
                            className="border rounded-lg p-4 hover:shadow-md transition-all"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 style={{ color: `var(--primary)` }} className="font-bold text-lg">
                                        {usuario.nome_completo}
                                    </h3>
                                    <p style={{ color: `var(--text-secondary)` }} className="text-sm">
                                        ID: {usuario.id}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="space-y-2 mb-4">
                                <p className="text-sm">
                                    <span style={{ color: `var(--text-secondary)` }}>Email:</span> {usuario.email}
                                </p>
                                <p className="text-sm">
                                    <span style={{ color: `var(--text-secondary)` }}>Senha:</span> {'•'.repeat(usuario.senha.length)}
                                </p>
                            </div>

                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => { setModalAberto(true); userId.current = usuario.id }}
                                    style={{ background: `var(--primary)` }}
                                    className="px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                                >
                                    ✏️ Editar
                                </button>
                                <button
                                    onClick={() => { deletaUsuario(usuario.id) }}
                                    style={{ background: `var(--danger)` }}
                                    className="px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                                >
                                    🗑️ Deletar
                                </button>
                            </div>
                        </div>
                    )
                })
            )}

            {modalAberto &&
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div 
                        style={{ 
                            background: `var(--background)`,
                            color: `var(--foreground)`
                        }}
                        className="w-[50vw] h-fit rounded-2xl shadow-lg flex flex-col px-6 py-6 gap-6 border border-gray-300"
                    >
                        <h2 className="text-2xl font-bold">Editar Usuário #{userId.current}</h2>
                        <div className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Novo Nome"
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
                                placeholder="Novo email"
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
                                placeholder="Nova Senha"
                                value={novoUsuario.senha}
                                onChange={(e) => { pegaInfo(e, "senha") }}
                                style={{ 
                                    background: `var(--background)`,
                                    borderColor: `var(--border)`,
                                    color: `var(--foreground)`
                                }}
                                className="p-3 rounded-lg border transition-all focus:border-blue-500"
                            />
                            <div className="flex gap-4 justify-end w-full pt-4">
                                <button
                                    onClick={() => { editarUsuario(userId.current); setModalAberto(false) }}
                                    style={{ background: `var(--primary)` }}
                                    className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                                >
                                    ✅ Confirmar
                                </button>
                                <button
                                    onClick={() => { setModalAberto(false) }}
                                    style={{ background: `var(--danger)` }}
                                    className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                                >
                                    ❌ Cancelar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
})

export default ListarUsuario

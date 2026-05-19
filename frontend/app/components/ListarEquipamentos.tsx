"use client"
import { useState, useEffect, useRef, ChangeEvent, useImperativeHandle, forwardRef } from "react"

export interface ListarEquipamentosRef {
    refresh: () => void
}

type SensorIoT = {
    id: number
    temperatura: number
    pressao: number
    umidade: number
    sensor_presenca: boolean
    trava_seguranca: boolean
}

const ListarEquipamentos = forwardRef<ListarEquipamentosRef>(function ListarEquipamentos(_, ref) {

    // === EQUIPAMENTOS ===
    const [equipamentos, setEquipamentos] = useState([{ id: 0, nome: "" }])
    const [novoEquipamento, setNovoEquipamento] = useState({ nome: "" })
    const [modalEditarEquip, setModalEditarEquip] = useState(false)
    const equipamentoId = useRef(0)

    const pegaEquipamentosBackend = async () => {
        try {
            const resposta = await fetch("http://localhost:8080/equipamentos")
            const json = await resposta.json()
            setEquipamentos(json)
        } catch (erro) {
            console.log(erro)
        }
    }

    useImperativeHandle(ref, () => ({
        refresh: pegaEquipamentosBackend
    }))

    const deletaEquipamento = async (id: number) => {
        if (!confirm("Tem certeza que deseja deletar este equipamento?")) return
        
        try {
            const resposta = await fetch(`http://localhost:8080/equipamentos/${id}`, { method: "DELETE" })
            const json = await resposta.json()
            alert(json.msg)
            pegaEquipamentosBackend()
        } catch (erro) {
            console.log(erro)
        }
    }

    const editaEquipamento = async (id: number) => {
        try {
            const resposta = await fetch(`http://localhost:8080/equipamentos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoEquipamento)
            })
            const json = await resposta.json()
            alert(json.msg)
            setNovoEquipamento({ nome: "" })
            pegaEquipamentosBackend()
        } catch (erro) {
            console.log(erro)
        }
    }

    // === SENSORES IoT (Node-RED) ===
    const [sensoresIoT, setSensoresIoT] = useState<SensorIoT[]>([])

    const pegaSensoresIoT = async () => {
        try {
            const resposta = await fetch("http://localhost:8080/iot")
            const json = await resposta.json()
            setSensoresIoT(json)
        } catch (erro) {
            console.log(erro)
        }
    }

    useEffect(() => {
        pegaEquipamentosBackend()
        pegaSensoresIoT()
        const intervalo = setInterval(pegaSensoresIoT, 5000)
        return () => clearInterval(intervalo)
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
                <span className="text-2xl">🖥️</span>
                <h2 className="text-xl font-bold">Equipamentos ({equipamentos.length})</h2>
            </div>

            {equipamentos.length === 0 ? (
                <div className="text-center py-8" style={{ color: `var(--text-secondary)` }}>
                    <p className="text-lg">Nenhum equipamento cadastrado</p>
                </div>
            ) : (
                equipamentos.map((equip, idx) => (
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
                                    {equip.nome}
                                </h3>
                                <p style={{ color: `var(--text-secondary)` }} className="text-sm">
                                    ID: {equip.id}
                                </p>
                            </div>
                        </div>

                        {/* Dados do sensor IoT vinculado pelo id */}
                        {(() => {
                            const sensor = sensoresIoT.find(s => s.id === equip.id)
                            if (!sensor) return (
                                <div style={{ background: `rgba(59, 130, 246, 0.1)`, borderColor: `var(--primary)` }} className="border rounded-lg p-3 mb-4">
                                    <p style={{ color: `var(--primary)` }} className="text-sm font-medium">
                                        📡 Aguardando dados do sensor IoT...
                                    </p>
                                </div>
                            )
                            return (
                                <div style={{ background: `rgba(16, 185, 129, 0.1)`, borderColor: `var(--accent)` }} className="border rounded-lg p-4 mb-4 space-y-2">
                                    <p style={{ color: `var(--accent)` }} className="font-bold text-sm uppercase tracking-wide">
                                        📡 Dados do Sensor (Node-RED)
                                    </p>
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <p>🌡️ Temperatura: <span className="font-semibold">{sensor.temperatura?.toFixed(2)} °C</span></p>
                                        <p>📊 Pressão: <span className="font-semibold">{sensor.pressao?.toFixed(2)} hPa</span></p>
                                        <p>💧 Umidade: <span className="font-semibold">{sensor.umidade?.toFixed(2)} %</span></p>
                                        <p>👁️ Presença: <span className={sensor.sensor_presenca ? "font-semibold" : ""}>{sensor.sensor_presenca ? "✅ Detectada" : "❌ Não"}</span></p>
                                    </div>
                                    <p>🔒 Trava: <span className={sensor.trava_seguranca ? "font-semibold" : ""}>{sensor.trava_seguranca ? "🔴 Ativada" : "🟢 Desativada"}</span></p>
                                </div>
                            )
                        })()}

                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => { equipamentoId.current = equip.id; setModalEditarEquip(true) }}
                                style={{ background: `var(--primary)` }}
                                className="px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                            >
                                ✏️ Editar
                            </button>
                            <button
                                onClick={() => deletaEquipamento(equip.id)}
                                style={{ background: `var(--danger)` }}
                                className="px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                            >
                                🗑️ Deletar
                            </button>
                        </div>
                    </div>
                ))
            )}

            {/* === MODAL EDITAR EQUIPAMENTO === */}
            {modalEditarEquip &&
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div 
                        style={{ 
                            background: `var(--background)`,
                            color: `var(--foreground)`
                        }}
                        className="w-[50vw] h-fit rounded-2xl shadow-lg flex flex-col px-6 py-6 gap-6 border border-gray-300"
                    >
                        <h2 className="text-2xl font-bold">Editar Equipamento #{equipamentoId.current}</h2>
                        <div className="flex flex-col gap-4">
                            <input 
                                type="text" 
                                placeholder="Novo Nome" 
                                value={novoEquipamento.nome}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => setNovoEquipamento({ nome: e.target.value })}
                                style={{ 
                                    background: `var(--background)`,
                                    borderColor: `var(--border)`,
                                    color: `var(--foreground)`
                                }}
                                className="p-3 rounded-lg border transition-all focus:border-blue-500"
                            />
                            <div className="flex gap-4 justify-end w-full pt-4">
                                <button
                                    onClick={() => { editaEquipamento(equipamentoId.current); setModalEditarEquip(false) }}
                                    style={{ background: `var(--primary)` }}
                                    className="px-6 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
                                >
                                    ✅ Confirmar
                                </button>
                                <button
                                    onClick={() => setModalEditarEquip(false)}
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

export default ListarEquipamentos

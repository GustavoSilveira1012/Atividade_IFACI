"use client"
import { useState, useEffect } from "react"

type Sensor = {
    id: number
    temperatura: number
    pressao: number
    umidade: number
    sensor_presenca: boolean
    trava_seguranca: boolean
}

export default function ListarSensores() {
    const [sensores, setSensores] = useState<Sensor[]>([])
    const [atualizando, setAtualizando] = useState(false)

    const pegaSensores = async () => {
        const url = "http://localhost:8080/iot"
        try {
            setAtualizando(true)
            const resposta = await fetch(url)
            const resposta_json = await resposta.json()
            setSensores(resposta_json)
        } catch (erro) {
            console.log(erro)
        } finally {
            setAtualizando(false)
        }
    }

    useEffect(() => {
        pegaSensores()
        const intervalo = setInterval(pegaSensores, 5000)
        return () => clearInterval(intervalo)
    }, [])

    return (
        <div 
            style={{ 
                background: `var(--background)`,
                border: `1px solid var(--border)`,
                color: `var(--foreground)`
            }}
            className="w-full max-h-[88vh] overflow-y-auto rounded-xl flex flex-col gap-6 p-6 shadow-md"
        >
            <div className="flex items-center justify-between sticky top-0 bg-inherit pb-4">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">📡</span>
                    <h2 className="text-xl font-bold">Sensores IoT ({sensores.length})</h2>
                </div>
                <button
                    onClick={pegaSensores}
                    disabled={atualizando}
                    style={{ 
                        background: `var(--primary)`,
                        color: `white`
                    }}
                    className="px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50"
                >
                    {atualizando ? "⏳ Atualizando..." : "🔄 Atualizar"}
                </button>
            </div>

            {sensores.length === 0 && (
                <div className="text-center py-12" style={{ color: `var(--text-secondary)` }}>
                    <p className="text-lg">📭 Nenhum dado recebido ainda</p>
                    <p className="text-sm">Aguardando dados do Node-RED...</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {sensores.map((sensor) => (
                    <div 
                        key={sensor.id} 
                        style={{ 
                            background: `var(--background)`,
                            borderColor: `var(--border)`
                        }}
                        className="border rounded-lg p-4 hover:shadow-md transition-all"
                    >
                        <h3 style={{ color: `var(--primary)` }} className="font-bold text-lg mb-3">
                            Sensor #{sensor.id}
                        </h3>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>🌡️ Temperatura:</span>
                                <span className="font-semibold">{sensor.temperatura?.toFixed(2)} °C</span>
                            </div>
                            <div className="flex justify-between">
                                <span>📊 Pressão:</span>
                                <span className="font-semibold">{sensor.pressao?.toFixed(2)} hPa</span>
                            </div>
                            <div className="flex justify-between">
                                <span>💧 Umidade:</span>
                                <span className="font-semibold">{sensor.umidade?.toFixed(2)} %</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t" style={{ borderColor: `var(--border)` }}>
                                <span>👁️ Presença:</span>
                                <span className="font-semibold">
                                    {sensor.sensor_presenca ? "✅ Detectada" : "❌ Não"}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span>🔒 Trava:</span>
                                <span className="font-semibold">
                                    {sensor.trava_seguranca ? "🔴 Ativada" : "🟢 Desativada"}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

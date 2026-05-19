"use client"
import { useRef } from "react"
import CriarEquipamento from "../components/CriarEquipamentos"
import Header from "../components/Header"
import ListarEquipamentos, { ListarEquipamentosRef } from "../components/ListarEquipamentos"

export default function Equipamentos() {
    const listarRef = useRef<ListarEquipamentosRef>(null)

    return (
        <div style={{ background: `var(--background)` }} className="min-h-screen">
            <Header />
            <div className="flex gap-6 p-6 max-w-7xl mx-auto">
                <CriarEquipamento onCriado={() => listarRef.current?.refresh()} />
                <ListarEquipamentos ref={listarRef} />
            </div>
        </div>
    )
}

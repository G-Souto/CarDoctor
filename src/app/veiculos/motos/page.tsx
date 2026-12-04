import ListaVeiculos from "@/components/ListaVeiculos/ListaVeiculos"

export default function Motos() {
  return (
    <ListaVeiculos
      tipo="MOTO"
      titulo="Motos cadastradas"
      icone="🏍️"
      imagem="/moto.png"
      mensagemVazia="Nenhuma moto cadastrada ainda."
    />
  )
}

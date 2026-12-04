import ListaVeiculos from "@/components/ListaVeiculos/ListaVeiculos"

export default function Carros() {
  return (
    <ListaVeiculos
      tipo="CARRO"
      titulo="Carros cadastrados"
      icone="🚗"
      imagem="/carro.png"
      mensagemVazia="Nenhum carro cadastrado ainda."
    />
  )
}

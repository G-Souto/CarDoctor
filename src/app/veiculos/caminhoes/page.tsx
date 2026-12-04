import ListaVeiculos from "@/components/ListaVeiculos/ListaVeiculos"

export default function Caminhoes() {
  return (
    <ListaVeiculos
      tipo="CAMINHAO"
      titulo="Caminhões cadastrados"
      icone="🚛"
      imagem="/caminhao.png"
      mensagemVazia="Nenhum caminhão cadastrado ainda."
    />
  )
}

import { AutomovelUsuario } from "@/types";
import { promises as fs } from "fs";
import { NextResponse } from "next/server";

const DATA_PATH = process.cwd() + "/src/data/automoveis.json";

// No Next.js 16 o `params` das rotas dinâmicas é uma Promise e o id chega como string
type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const file = await fs.readFile(DATA_PATH, "utf-8");
    const automovel: AutomovelUsuario[] = JSON.parse(file);
    const index = automovel.findIndex((a) => a.ID_AUTOMOVEL === Number(id));
    if (index === -1) {
      return NextResponse.json({ msg: "Automovel não encontrado" }, { status: 404 });
    }
    const body = await request.json();
    automovel.splice(index, 1, body);
    await fs.writeFile(DATA_PATH, JSON.stringify(automovel, null, 2));
    return NextResponse.json({ msg: "Automovel atualizado com sucesso" });
  } catch (error) {
    return NextResponse.json({ msg: "Erro ao atualizar automovel: " + error }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const file = await fs.readFile(DATA_PATH, "utf-8");
    const automovel: AutomovelUsuario[] = JSON.parse(file);
    const index = automovel.findIndex((a) => a.ID_AUTOMOVEL === Number(id));
    if (index === -1) {
      return NextResponse.json({ msg: "Automovel não encontrado" }, { status: 404 });
    }
    automovel.splice(index, 1);
    await fs.writeFile(DATA_PATH, JSON.stringify(automovel, null, 2));
    return NextResponse.json({ msg: "Automovel apagado com sucesso" });
  } catch (error) {
    return NextResponse.json({ msg: "Erro ao apagar o automovel: " + error }, { status: 500 });
  }
}

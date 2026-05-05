import { Response } from "express";

export class ListView {
  static added(res: Response): void {
    res.status(201).json({ mensagem: "Item adicionado na lista." });
  }

  static removed(res: Response, item: unknown): void {
    res.json({ removido: item });
  }

  static removedAt(res: Response, item: unknown, index: number): void {
    res.json({ removido: item, indice: index });
  }

  static last(res: Response, item: unknown): void {
    res.json({ ultimo: item });
  }

  static itemAt(res: Response, index: number, item: unknown): void {
    res.json({ indice: index, item });
  }

  static all(res: Response, id: number, name: string, size: number, items: unknown[]): void {
    res.json({ estrutura: { id, name }, tamanho: size, itens: items });
  }

  static cleared(res: Response): void {
    res.json({ mensagem: "Lista limpa com sucesso." });
  }

  static empty(res: Response): void {
    res.status(404).json({ erro: "A lista está vazia." });
  }

  static invalidIndex(res: Response, action: "consulta" | "remoção"): void {
    res.status(404).json({ erro: `Índice inválido para ${action}.` });
  }

  static missingItem(res: Response): void {
    res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição." });
  }

  static invalidIndexParam(res: Response): void {
    res.status(400).json({ erro: "O parâmetro index deve ser um número." });
  }
}
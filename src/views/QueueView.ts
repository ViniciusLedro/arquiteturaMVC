import { Response } from "express";

export class QueueView {
  static added(res: Response): void {
    res.status(201).json({ mensagem: "Item adicionado na fila."});
  }

  static removed(res: Response, item: unknown): void {
    res.json({ removido: item});
  }

  static front(res: Response, item: unknown): void {
    res.json({ frente: item });
  }

  static all(res: Response, id: number, name: string, size: number, items: unknown[]): void {
    res.json({estrutura: {id, name}, tamanho: size, itens: items});
  }

  static cleared(res: Response): void {
    res.json({ mensagem: "Fila limpa com sucesso."});
  } 
  
  static empty(res: Response): void {
    res.status(404).json({erro: "A fila está vazia."});
  }

  static missingItem(res: Response): void {
    res.status(400).json({ erro: "Informe o campo 'item' no corpo da requisição."});
  }
  }

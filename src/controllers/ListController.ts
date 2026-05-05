import { Request, Response } from "express";
import { list } from "../models/instances";
import { ListView } from "../views/ListView";

export class ListController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;
    if (item === undefined) return ListView.missingItem(res);
    list.add(item);
    ListView.added(res);
  }

  public remove(_req: Request, res: Response): void {
    const removed = list.remove();
    if (removed === undefined) return ListView.empty(res);
    ListView.removed(res, removed);
  }

  public removeAt(req: Request, res: Response): void {
    const index = Number(req.params.index);
    if (Number.isNaN(index)) return ListView.invalidIndexParam(res);
    const removed = list.removeAt(index);
    if (removed === undefined) return ListView.invalidIndex(res, "remoção");
    ListView.removedAt(res, removed, index);
  }

  public getAt(req: Request, res: Response): void {
    const index = Number(req.params.index);
    if (Number.isNaN(index)) return ListView.invalidIndexParam(res);
    const item = list.getAt(index);
    if (item === undefined) return ListView.invalidIndex(res, "consulta");
    ListView.itemAt(res, index, item);
  }

  public peek(_req: Request, res: Response): void {
    const last = list.peek();
    if (last === undefined) return ListView.empty(res);
    ListView.last(res, last);
  }

  public getAll(_req: Request, res: Response): void {
    ListView.all(res, list.getId(), list.name, list.getSize(), list.getItems());
  }

  public clear(_req: Request, res: Response): void {
    list.clear();
    ListView.cleared(res);
  }
}
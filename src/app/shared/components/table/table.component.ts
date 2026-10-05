import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, Type } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { ModalInteractionComponent } from '../../interfaces/modalInteractionComponent.interface';

interface Column {
  Header: string,
  Property: string | null
}

export interface setTableData<T> {
  data: T[],
  isUndeletable?: boolean
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent<T> implements OnChanges {

  list: T[] = [];
  undeletable: T[] = [];
  @Input() component?: Type<ModalInteractionComponent<T>>;
  @Input() inputs: Partial<ModalInteractionComponent<T>> = {}
  @Input() isExternalAction: boolean = false;
  @Input() setValue?: setTableData<T>;
  @Input() columns?: Column[];
  @Output() edit = new EventEmitter<T>();
  @Output() delete = new EventEmitter<T>();
  @Output() result = new EventEmitter<T[]>();

  constructor(private _modal: ModalService) { }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['setValue'] && !(JSON.stringify(changes['setValue'].currentValue) === JSON.stringify(changes['setValue'].previousValue))) {
      if (this.setValue && this.setValue.data && this.setValue.data.length != 0) {
        if (this.setValue.isUndeletable) this.undeletable.push(...this.setValue.data);
        this.list.push(...this.setValue.data);
      }
    }
  }
  
  isDeletable(item: T) {
    return this.undeletable.find(x => item === x) ? false : true;
  }

  async setModal(i?: number) {
    if (!this.component) return;
    if (i != undefined) this.inputs.item = this.list![i];
    const result = await this._modal.open<T>(this.component, this.inputs);
    if (result) {
      if (i != undefined) this.list![i] = result;
      else this.list?.push(result);
      this.result.emit(this.list);
    }
  }

  async editItem(i: number) {
    if (this.isExternalAction) this.edit.emit(this.list![i]);
    else await this.setModal(i);
  }

  deleteItem(i: number) {
    if (this.isExternalAction) this.delete.emit(this.list![i]);
    else {
      this.list?.splice(i, 1);
    }
  }

  getObjectsPropertyValue(obj: any, prop: string | null) {
    if (obj && typeof obj !== 'object' && !prop) return obj;
    if (obj && typeof obj === 'object') {
      if (obj.hasOwnProperty(prop)) return obj[prop!];
      else null;
    }
    return null;
  }

}

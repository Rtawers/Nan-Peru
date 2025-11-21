import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataPassingService {
  private data: any;

  constructor() { }

  setData(data: any) {
    this.data = data;
  }

  getData() {
    const tempData = this.data;
    this.clearData();
    return tempData;
  }

  clearData() {
    this.data = undefined;
  }
}
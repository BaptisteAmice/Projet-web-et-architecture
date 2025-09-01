import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { ApiHelperService } from '../services/api-helper.service';
import { environment } from '../environments/environment';
import { PopupService } from '../popup/popup.service';

@Component({
  selector: 'app-associations-list',
  templateUrl: './associations-list.component.html',
  styleUrl: './associations-list.component.scss'
})
export class AssociationsListComponent implements OnInit {

    displayedColumns: string[] = ['id','name'];
    dataSource: any;

    searchValue: string = '';
    fullAssociationList: any = [];
    searchOptions: string[] = ['id','name'];
    searchParam: string = 'id';

    constructor(
      private api: ApiHelperService,
      private http: HttpClient,
      private popupService: PopupService,
    ) {}

  ngOnInit(): void {
    this.updateDataSource();
  }

  updateDataSource(): void {
    const request: Observable<any> = this.http.get(environment.api + '/associations', { observe: 'response' });
    next : lastValueFrom(request).then(
      response => {
        this.fullAssociationList = response.body;
        this.dataSource = this.fullAssociationList;
      },
      error => {
        this.popupService.openPopup("Can't get associations : "+ error.message,"Error "+error.status);
      });
  }

  add(): void {
    const name: string = (document.getElementById('name') as HTMLInputElement).value;

    if (name == ''){
      this.popupService.openPopup("Please fill all fields");
      return;
    }

    this.api.post({endpoint: '/associations', data: { name }})
      .then(response => {},
        error => this.popupService.openPopup("Can't add association : "+ error.message,"Error "+error.status))
      .finally(() => {
        //update the list
        this.updateDataSource();
      });
  }

  delete(id: string): void{
    this.api.delete({endpoint: '/associations/'+id}).then(response => {},
      error => this.popupService.openPopup("Can't delete association : "+ error.message,"Error "+error.status))
      .finally(() => {
        //update the list
        this.updateDataSource();
      });
  }

  updateSearch(): void{
    //filter the list
    if(this.searchValue != ''){
      this.dataSource = this.fullAssociationList.filter((user: any) => {
        return user[this.searchParam].toString().toLowerCase().includes(this.searchValue.toLowerCase());
      });
    } else {
      this.dataSource = this.fullAssociationList;
    }
  }

  setSearchParam(param: string): void{
    this.searchParam = param;
    this.updateSearch();
  }

}

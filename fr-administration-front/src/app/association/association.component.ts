import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { PopupService } from '../popup/popup.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-association',
  templateUrl: './association.component.html',
  styleUrl: './association.component.scss'
})
export class AssociationComponent implements OnInit{
  private id: string | undefined;
  public name: String | undefined;
  public listMembers : any[] = [];
  public listNonMembers : any[] = [];
  public existingRoles = ['Member', 'President', 'Treasurer', 'Secretary'];
  membersDisplayedColumns: string[] = ['id','lastname','firstname','age','details'];
  memberIdToadd: string | undefined;
  memberRoleToAdd: string = 'Member';
  memberCurrentName: string = 'Choose member';

  public listMinutes = [];
  minutesDisplayedColumns: string[] = ['id','date','content'];
  minutesSortOptions: string[] = ['id','date','content'];
  public minutesSort = 'id';
  public minutesOrder = 'asc';

  isConnectedMember: boolean = false;
  editMod: boolean = false;

  constructor(private route: ActivatedRoute, private http: HttpClient, private popupService: PopupService,
    private tokenStorageService: TokenStorageService) {
  }

  ngOnInit(): void {
    this.route.params.subscribe(
      (params: Params) => {
        this.getValues(params['id']);
      }
    );
  }

  private getValues(id: string) {
    this.id = id;
    const request: Observable<any> = this.http.get(environment.api+ '/associations/'+id, { observe: 'response' });
    request.subscribe(
      response => this.name = response.body.name,
      error =>this.popupService.openPopup("Can't get association : "+ error.message,"Error "+error.status));
    this.updateMembers();
    this.updateMinutes();

  }

  private updateMinutes() {
    const requestMinutes: Observable<any> = this.http.get(environment.api+ '/associations/'+this.id+'/minutes?sort='+this.minutesSort+'&order='+this.minutesOrder, { observe: 'response' });
    requestMinutes.subscribe(response => this.listMinutes = response.body,
      error => this.popupService.openPopup("Can't get minutes : "+ error.message,"Error "+error.status));
  }

  private updateMembers() {
    const requestMembers: Observable<any> = this.http.get(environment.api+ '/associations/'+this.id+'/members', { observe: 'response' });
    requestMembers.subscribe(response => {
      this.listMembers = response.body;

      //is the connected user a member of this association ?
      this.isConnectedMember = this.listMembers.find((member: any) => member.id == this.tokenStorageService.getUsername()) !== undefined;

      // depends on the list of members
      this.updateNonMembers();
    },
    error => this.popupService.openPopup("Can't get members : "+ error.message,"Error "+error.status));
  }

  private updateNonMembers() {
    const requestAllUsers: Observable<any> = this.http.get(environment.api+ '/users', { observe: 'response' });
    requestAllUsers.subscribe(response => this.listNonMembers = response.body.filter(
       (user: any) => !this.listMembers.find((member: any) => member.id === user.id)),
       error => this.popupService.openPopup("Can't get users : "+ error.message,"Error "+error.status));
  }

  public addMinute() {
    const date = document.getElementById(
      'minuteDate',
    ) as HTMLInputElement | null;

    const content = document.getElementById(
      'content',
    ) as HTMLInputElement | null;

    let idsCheck: string[] = [];
    this.listMembers.forEach(member => {
      const checkid = document.getElementById(
        'check'+member.id,
      ) as HTMLInputElement | null;
      if (checkid?.checked) idsCheck.push(member.id);

    });

    if (date?.value === '' || content?.value === '            ') {
      this.popupService.openPopup("Please fill all fields");
      return;
    }

    const request: Observable<any> = this.http.post(environment.api+ '/minutes', {date: date?.value, content: content?.value, idAssociation: this.id, idVoters: idsCheck}, { observe: 'response' });

    request.subscribe(response =>
      {
        this.updateMinutes();
      });

  }

  setEditMod(editMod: boolean) {
    this.editMod = editMod;
    console.log(this.editMod);
  }

  updateAssociation(name?: string) {
    if(name == "") name = undefined;
    const request: Observable<any> = this.http.put(environment.api+ '/associations/'+this.id, { name, observe: 'response' });
    request.subscribe(response => {
      this.setEditMod(false);
      this.getValues(this.id as string);
    },
    error => this.popupService.openPopup("Can't update association : "+ error.message,"Error "+error.status));
  }

  public setMinutesSort(sort: string) {
    this.minutesSort = sort;
    this.updateMinutes();
  }

  public setMinutesOrder(order: string) {
    this.minutesOrder = order;
    this.updateMinutes();
  }

  public modifyMemberRoleToAdd(role : string) {
    this.memberRoleToAdd = role;
  }
  public modifyMemberIdToadd (id : string, firstname : string, lastname: string) {
    this.memberIdToadd = id;
    this.memberCurrentName = firstname + ' ' + lastname;
  }
  public addMember() {
    if (this.memberIdToadd === undefined || this.memberRoleToAdd === undefined) {
      this.popupService.openPopup("Please fill all fields");
      return;

    }
    const request: Observable<any> = this.http.post(environment.api+ '/roles', {name: this.memberRoleToAdd, idUser: this.memberIdToadd, idAssociation: this.id}, { observe: 'response' });

    request.subscribe(response =>
      {
        this.updateMembers();
      },
      error => this.popupService.openPopup("Can't add member : " + error.status, "Error "+error.status));

    //reset the form
    this.memberIdToadd = undefined;
    this.memberCurrentName = 'Choose member';
  }

  public removeMember(idUser: string) {
    const request: Observable<any> = this.http.delete(environment.api+ '/roles/'+idUser+'/'+this.id, { observe: 'response' });
    request.subscribe(response =>
      {
        this.updateMembers();
      },
      error => this.popupService.openPopup("Can't remove member : " + error.status, "Error "+error.status));
    }

    public removeMinute(idMinute: string) {
      const request: Observable<any> = this.http.delete(environment.api+ '/minutes/'+idMinute, { observe: 'response' });
      request.subscribe(response =>
        {
          this.updateMinutes();
        },
        error => this.popupService.openPopup("Can't remove minute : " + error.status, "Error "+error.status));
      }
}

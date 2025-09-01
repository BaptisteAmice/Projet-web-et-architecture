import { Component } from '@angular/core';
import { ApiHelperService } from '../services/api-helper.service';
import { PopupService } from '../popup/popup.service';

/**
 * @deprecated Used for testing purposes only
 */
@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss'
})
export class AddUserComponent {

  constructor(
          private api: ApiHelperService,
          private popupService: PopupService,
    ) {}


    ngOnInit(): void {
    }


    add(): void {
      const firstname: string = (document.getElementById('firstname') as HTMLInputElement).value;
      const lastname: string = (document.getElementById('lastname') as HTMLInputElement).value;
      const age: string = (document.getElementById('age') as HTMLInputElement).value;
      const password: string = (document.getElementById('password') as HTMLInputElement).value;
      this.api.post({endpoint: '/users', data: { firstname, lastname, age , password }}).then(response => {
        //reload to update all components (incuding the navbar)
        location.reload();},
        error => this.popupService.openPopup("Can't add user : "+ error.message,"Error "+error.status));
    }
}

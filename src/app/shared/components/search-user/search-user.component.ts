import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalInteractionComponent } from '../../interfaces/modalInteractionComponent.interface';
import { UserByIdNumber } from 'src/app/information/interfaces/userResponses.interface';
import { UserService } from '../../services/user.service';
import { setInstitutionMember } from 'src/app/institution/interfaces/institutionRequests.interface';

@Component({
  selector: 'app-search-user',
  templateUrl: './search-user.component.html',
  styleUrls: ['./search-user.component.css']
})
export class SearchUserComponent extends ModalInteractionComponent<setInstitutionMember> {
  txtValue: string | null = null;
  idNumber: string = "";

  constructor(private _user: UserService) {
    super();
  }

  searchUser() {
    this._user.getUserByIdNumber(this.idNumber).subscribe(rps => {
      this.item = {
        idUser: rps.data.id,
        names: rps.data.names,
        lastNames: rps.data.lastNames,
      };
    }, error => {
      this.item = null
    });
  }

  clear() {
    this.txtValue = null; this.txtValue = "";
    this.item = null
  }

  send() {
    this.close.emit(this.item);
  }

}

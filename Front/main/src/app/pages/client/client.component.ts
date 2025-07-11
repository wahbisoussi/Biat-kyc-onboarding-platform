import { Component } from '@angular/core';
import { DocumentUploadComponent } from "./components/document-upload/document-upload.component";
import { PersonalInfoComponent } from "./components/personal-info/personal-info.component";

@Component({
  selector: 'app-client',
  imports: [DocumentUploadComponent, PersonalInfoComponent],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss'
})
export class ClientComponent {

}

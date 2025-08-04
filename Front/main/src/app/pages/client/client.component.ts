import { Component } from '@angular/core';
import { DocumentUploadComponent } from "./components/document-upload/document-upload.component";
import { PersonalInfoComponent } from "./components/personal-info/personal-info.component";
import { ProfessionalInfoComponent } from "./components/professional-info/professional-info.component";
import { ContactDetailsComponent } from "./components/contact-details/contact-details.component";
import { LoanRequestComponent } from "./components/loan-request/loan-request.component";

@Component({
  selector: 'app-client',
  imports: [DocumentUploadComponent, PersonalInfoComponent, ProfessionalInfoComponent, ContactDetailsComponent, LoanRequestComponent],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss'
})
export class ClientComponent {

}

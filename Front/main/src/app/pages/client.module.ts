import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientComponent } from './client/client.component';
import { PersonalInfoComponent } from './client/components/personal-info/personal-info.component';
import { DocumentUploadComponent } from './client/components/document-upload/document-upload.component';
import { ProfessionalInfoComponent } from './client/components/professional-info/professional-info.component';
import { ContactDetailsComponent } from './client/components/contact-details/contact-details.component';

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    ClientComponent,
    PersonalInfoComponent,
    DocumentUploadComponent,
    ProfessionalInfoComponent,
    ContactDetailsComponent
  ],
  exports: [
    ClientComponent // Optional, only if needed by other modules
  ]
})
export class ClientModule { }
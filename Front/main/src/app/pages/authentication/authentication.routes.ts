import { Routes } from '@angular/router';

import { AppSideLoginComponent } from './side-login/side-login.component';
import { SideRegisterComponent } from './side-register/side-register.component';
import { VerifyComponent } from './verify/verify.component';
import { PendingComponent } from './pending/pending.component';
import { UploadDocumentsComponent } from './upload-documents/upload-documents.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { VerifyPwdComponent } from './verify-pwd/verify-pwd.component';
import { NewPasswordComponent } from './new-password/new-password.component';
import { SetPasswordComponent } from './set-password/set-password.component';

export const AuthenticationRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'login',
        component: AppSideLoginComponent,
      },
      {
        path: 'register',
        component: SideRegisterComponent,
      },
      {
        path: 'verify',
        component: VerifyComponent,
      },
      {
        path: 'pending',
        component: PendingComponent,
      },
      {
        path: 'upload-documents',
        component: UploadDocumentsComponent,
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent,
      },
      {
        path: 'verify-pwd',
        component: VerifyPwdComponent,
      },
      {
        path: 'new-password',
        component: NewPasswordComponent,
      },
      {
        path: 'set-password',
        component: SetPasswordComponent,
      },
    ],
  },
];

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material/material.module';
import { ClientsComponent } from '../components/clients/clients.component';
import { AddClientComponent } from '../components/add-client/add-client.component';
import {AsyncPipe} from '@angular/common';

@NgModule({
  declarations: [
   ClientsComponent,
   AddClientComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,AsyncPipe
  ],
  exports:[
  ]
})

export class ClientsModule { }

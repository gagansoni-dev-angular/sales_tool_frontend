import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { MyActivitiesComponent } from '../components/my-activities/my-activities.component';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    MyActivitiesComponent
  ],
  imports: [
    CommonModule,FormsModule,
    MaterialModule
  ],
  exports:[
  ]
})

export class MyActivitiesModule { }

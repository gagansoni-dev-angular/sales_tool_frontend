import { Component, OnInit } from '@angular/core';
import * as RoleMenu from './menus'
import { Router } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  menus: any;
  isReportsOpen = false;
  isEmployeeReportOpen = false;
 


  constructor(private router: Router) {
  }
  ngOnInit(): void {
    this.initSidebar();
  }
  initSidebar() {
    if (typeof localStorage != 'undefined') {
      const userResp=JSON.parse(localStorage.getItem('userResponse') as string);
       if(userResp.roleId == 1){
         this.menus= RoleMenu.adminMenu;
       }
      if (userResp.roleId == 2) {
        this.menus = RoleMenu.orgAdminMenu;
      }
      if (userResp.roleId == 3) {
        this.menus = RoleMenu.hrMenu;
      }
      if (userResp.roleId == 4) {
        this.menus = RoleMenu.salesMenu;
      }
    }
  }

       // Toggle Reports Menu
  toggleReports() {
    this.isReportsOpen = !this.isReportsOpen;
    if (!this.isReportsOpen) {
      this.isEmployeeReportOpen = false; // Close nested menu when Reports is closed
      
    }
  }

  //  Toggle Employee Report Menu
  toggleEmployeeReport() {
    this.isEmployeeReportOpen = !this.isEmployeeReportOpen;
  }


  
    }
  



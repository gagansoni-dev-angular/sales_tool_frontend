import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from '../../environments/environment';
import { LINKS } from '../constants/links';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, Subscription, map, throwError } from 'rxjs';
import { response } from 'express';
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url: string;
  token: any;

  constructor(private httpService: HttpService, private httpClient: HttpClient) {
    this.url = environment.baseURL;
    if (typeof localStorage != 'undefined') {
      const userResponse: any = localStorage.getItem('userResponse');
      this.token = JSON.parse(userResponse);
    }
  }

  getHeader() {
    const token: string = JSON.parse(localStorage.getItem('userResponse') as string).token;
    return new HttpHeaders({
      'Authorization': "Bearer " + token,
    });
  }

  register(data: any): Observable<any> {
    return this.httpService.post(LINKS.REGISTER, data).pipe(map(response => response))
  }
  loginUser(data: any): Observable<any> {
    return this.httpService.post(LINKS.LOGIN, data).pipe(map(response => response))
  }
  getAllPendingRequest(params?: any): Observable<any> {
    if (!this.token || !this.token.token) {
      console.error("Token is not available.");
      return throwError("Token is not available.");
    }
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_PENDING_REQUESTS, params, headers);
  }
  approveOrgRequest(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.APPROVE_ORG_REQUEST, data, headers).pipe(map(response => response))
  }
  getAllTeamMembers(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_TEAM_MEMBERS_LIST, params, headers);
  }
  createTeamMembers(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_TEAM_MEMBERS, data, headers).pipe(map(response => response))
  }
  updateTeamMembers(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_TEAM_MEMBERS}/${data.id}`, data, headers).pipe(map(response => response))
  }
  disableTeamMembers(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.DISABLE_TEAM_MEMBERS}/${data.id}`, data, headers).pipe(map(response => response))
  }
  enaableTeamMembers(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.ENAABLE_TEAM_MEMBERS}/${data.id}`, data, headers).pipe(map(response => response))
  }
  createEmployee(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_EMPLOYEE, data, headers).pipe(map(response => response))
  }
  deleteEmployee(id: number, data?: any) {
    const headers = this.getHeader();
    return this.httpService.delete(`${LINKS.DELETE_EMPLOYEE}/${id}`, headers).pipe(map(response => response))
  }
  getAllEmployees(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_EMPLOYEES_LIST, params, headers).pipe(map(response => response))
  }

  getAllEmployeesByFilter(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_EMPLOYEES_LIST, params, headers).pipe(map(response => response))
  }

  getEmployeeDetails(data: any, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_EMPLOYEE_DETAILS}/${data.emp}`, params, headers).pipe(map(response => response))
  }
  updateEmployee(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_EMPLOYEE}/${data.empId}`, data, headers).pipe(map(response => response))
  }
  disableEmployee(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.DISABLE_EMPLOYEE}/${data.empId}`, {}, headers).pipe(map(response => response))
  }
  enableEmployee(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.ENABLE_EMPLOYEE}/${data.empId}`, {}, headers).pipe(map(response => response))
  }
  getAllActiveEmployees(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ACTIVE_EMPLOYEES, params, headers).pipe(map(response => response))
  }
  getAllActiveSalesMembers(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_ACTIVE_SALES_MEMBERS, params, headers);
  }
  createNewProject(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_NEW_PROJECT, data, headers).pipe(map(response => response))
  }
  getAllProjects(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_PROJECTS, params, headers);
  }
  updateProject(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_PROJECT}/${data.id}`, data, headers).pipe(map(response => response))
  }
  getEmployeeProjectDetails(data: any, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.EMPLOYEE_PROJECT_DETAILS}/${data.employeeCode}`, params, headers).pipe(map(response => response))
  }
  changePassword(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CHANGE_PASSWORD, data, headers).pipe(map(response => response))
  }
  forgotPassword(data: any): Observable<any> {
    return this.httpService.post(LINKS.FORGOT_PASSWORD, data).pipe(map(response => response))
  }
  getMyProfile(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_MY_PROFILE, params, headers).pipe(map(response => response));
  }
  getAllProjectEmployees(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_PROJECT_EMPLOYEES, params, headers).pipe(map(response => response));
  }
  getDashboardData(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_DASHBOARD_DATA, params, headers).pipe(map(response => response));
  }
  getAllClients(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_CLIENTS_LIST, params, headers).pipe(map(response => response));
  }
  createClient(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_CLIENT, data, headers).pipe(map(response => response))
  }
  updateClient(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_CLIENT}/${data.cid}`, data, headers).pipe(map(response => response))
  }
  getClientById(data: any, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_CLIENT_BY_ID}/${data.id}`, params, headers).pipe(map(response => response))
  }
  getAllActiveClients(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_ACTIVE_CLIENTS, params, headers).pipe(map(response => response))
  }
  uploadEmpFile(file: File): Observable<any> {
    const headers = this.getHeader();
    const formData = new FormData()
    formData.append('file', file, file.name);
    return this.httpService.post(LINKS.UPLOAD_EMP_FILE, formData, headers);
  }
  getAllVendors(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_VENDORS_LIST, params, headers).pipe(map(response => response));
  }
  createVendor(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_VENDOR, data, headers).pipe(map(response => response))
  }
  updateVendor(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_VENDOR}/${data.vid}`, data, headers).pipe(map(response => response))
  }
  getAllActiveVendors(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.ALL_ACTIVE_VENDOR, params, headers).pipe(map(response => response));
  }
  deleteVendor(id: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.delete(`${LINKS.DELETE_VENDOR}/${id}`, headers).pipe(map(response => response))
  }
  createActivity(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_ACTIVITY, data, headers).pipe(map(response => response))
  }
  updateActivity(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_ACTIVITY}/id/${data[0].id}/empCode/${data[0].employeeDetails.employeeCode}`, data, headers).pipe(map(response => response))
  }
  getAllActivities(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_ACTIVITIES, params, headers).pipe(map(response => response));
  }
  getMyActivities(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_MY_ACTIVITIES, params, headers).pipe(map(response => response));
  }
  getEmployeeAllActivities(code: any, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_EMPLOYEE_ACTIVITY}/${code}`, params, headers).pipe(map(response => response));
  }
  deleteActivity(id: number, data?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.delete(`${LINKS.DELETE_ACTIVITY}/${id}`, headers).pipe(map(response => response))
  }
  getEmployeeReport(empCode: string, params: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_EMPLOYEE_REPORT}/${empCode}`, params, headers).pipe(map(response => response));
  }
  saveInvoice(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(`${LINKS.SAVE_INVOICE}`, data, headers).pipe(map(response => response));
  }
  getInvoices(invoice: number | string, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_INVOICE}/${invoice}`, params, headers).pipe(map(response => response));
  }

  
  editInvoice(data: any) {
    const headers = this.getHeader();
    // return this.httpService.post(`${LINKS.EDIT_INVOICE}/${data.invoiceNumber}`, data, headers).pipe(map(response => response));
    return this.httpService.post(`${LINKS.EDIT_INVOICE}`, data, headers).pipe(map(response => response));
  }
  cancelInvoice(id: number | string, data: any) {
    const headers = this.getHeader();
    return this.httpService.post(`${LINKS.CANCEL_INVOICE}/${id}`, data, headers).pipe(map(response => response));
  }

  getProjectByClient(clientName?: string): Observable<any> {
    const headers = this.getHeader();
    console.log(headers);
    return this.httpService.get(`${LINKS.GET_CLIENT_PROJECTS}/${clientName}`,{}, headers).pipe(map(response => response));
  }
  getFilteredInvoices(invoice: number | string,params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_FILTERED_INVOICE}/${invoice}`, params, headers).pipe(map(response => response));
  }


  addTransaction(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_PAYMENT, data, headers).pipe(map(response => response));
  }
  
  updateTransaction(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_PAYMENT}/${data.id}`, data, headers).pipe(map(response => response));
  }
  
  getTransactionByInvoiceId(invoiceId: number | string, params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(`${LINKS.GET_PAYMENT_BY_INVOICEID}/${invoiceId}`, params, headers).pipe(map(response => response));
  }
  
  getTransaction(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_PAYMENT, params, headers).pipe(map(response => response));
  }
  
  deleteTransaction(id: number | string): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.delete(`${LINKS.DELETE_PAYMENT}/${id}`, headers).pipe(map(response => response));
  }


  //reports
  //employee-profit
  getProfit(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.EMPLOYEE_PROFIT_REPORT, params, headers).pipe(map(response => response));
  }

//shadow-employee-profit
  getShadowProfit(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.SHADOW_EMPLOYEE_PROFIT_REPORT, params, headers).pipe(map(response => response));
  }

  //interview report
  getInterviewReport(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_INTERVIEW_REPORT, params, headers).pipe(map(response => response));
  }


  //get invoices by client id and date range
  getPendingInvoice(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_INVOICES_BY_CLIENT, params, headers).pipe(map(response => response));
  }

  //get invoice clients summary
  getClientsSummary(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_INVOICES_OF_ALL_CLIENTS, params, headers).pipe(map(response => response));
  }

  //get sales report
  getSalesReport(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_SALES_REPORT, params, headers).pipe(map(response => response));
  }




   /**
   * Add new Application Setting
   */
   addSetting(data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.post(LINKS.CREATE_APPLICATION_SETTING, data, headers)
      .pipe(map(response => response));
  }

  /**
   * Update Application Setting
   */
  updateSetting(id: number | string, data: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.put(`${LINKS.UPDATE_APPLICATION_SETTING}/${id}`, data, headers)
      .pipe(map(response => response));
  }

  /**
   * Get all Application Settings
   */
  getAllSettings(params?: any): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.get(LINKS.GET_ALL_APPLICATION_SETTING, params, headers)
      .pipe(map(response => response));
  }

  /**
   * Delete Application Setting by ID
   */
  deleteSetting(id: number | string): Observable<any> {
    const headers = this.getHeader();
    return this.httpService.delete(`${LINKS.DELETE_APPLICATION_SETTING}/${id}`, headers)
      .pipe(map(response => response));
  }





  /**
 * Add new Project Milestone
 */
addMilestone(data: any): Observable<any> {
  const headers = this.getHeader();
  return this.httpService.post(LINKS.CREATE_MILESTONE, data, headers)
    .pipe(map(response => response));
}

/**
 * Update Project Milestone
 */
updateMilestone(id: number | string, data: any): Observable<any> {
  const headers = this.getHeader();
  return this.httpService.put(`${LINKS.UPDATE_MILESTONE}/${id}`, data, headers)
    .pipe(map(response => response));
}

/**
 * Get all Project Milestones
 */
getAllMilestones(params?: any): Observable<any> {
  const headers = this.getHeader();
  return this.httpService.get(LINKS.GET_ALL, params, headers)
    .pipe(map(response => response));
}

/**
 * Delete Project Milestone by ID
 */
deleteMilestone(id: number | string): Observable<any> {
  const headers = this.getHeader();
  return this.httpService.delete(`${LINKS.DELETE_MILESTONE}/${id}`, headers)
    .pipe(map(response => response));
}

  
 
}

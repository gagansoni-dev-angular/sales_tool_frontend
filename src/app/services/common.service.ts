import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { StoreCookies } from '../scripts/storeCookies';
import { Router } from '@angular/router';
import { SnackbarService } from './snackbar.service';
import { GlobalConstants } from '../shared/global-constants';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private proj:BehaviorSubject<any> = new BehaviorSubject(null);
  public getProj:Observable<any> = this.proj.asObservable();
  private member:BehaviorSubject<any> = new BehaviorSubject(null);
  public getMember:Observable<any> = this.member.asObservable();
  private employee:BehaviorSubject<any> = new BehaviorSubject(null);
  public getEmployee:Observable<any> = this.employee.asObservable();
  private client:BehaviorSubject<any> = new BehaviorSubject(null);
  public getClient:Observable<any> = this.client.asObservable();
  private vendor:BehaviorSubject<any> = new BehaviorSubject(null);
  public getVendor:Observable<any> = this.vendor.asObservable();

  constructor(private router:Router, private snackbar:SnackbarService) { }
  
  getUserDetails(){
    return JSON.parse(localStorage.getItem('userResponse') as string);
  }
  getUserProfile():any{
    return JSON.parse(localStorage.getItem('userProfile') as string);
  }
  
  setProj(proj:any):void{
    this.proj.next(proj)
  }
  setMember(member:any):void{
    this.member.next(member)
  }
  setEmployee(member:any):void{
    this.employee.next(member)
  }
  setClient(member:any):void{
    this.client.next(member)
  }
  setVendor(vendor:any){
    this.vendor.next(vendor)
  }

  getStoreCookies():StoreCookies{
    return new StoreCookies();
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  sessionExpiredMsg(){
    this.snackbar.openSnackBar(`${GlobalConstants.SESSION_EXPIRED} ${GlobalConstants.LOGIN_AGAIN}`);
  }
  unauthorizedMsg(){
    this.snackbar.openSnackBar(`${GlobalConstants.USER_IS_UNAUTHORIZED} ${GlobalConstants.LOGIN_AGAIN}`);
  }
}

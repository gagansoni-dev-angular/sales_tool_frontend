import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  if(typeof localStorage != 'undefined'){
    const userResp:any = localStorage.getItem('userResponse');
    if (userResp)
    return true;
  else
    return false;
  } else {
    return false;
  }
};

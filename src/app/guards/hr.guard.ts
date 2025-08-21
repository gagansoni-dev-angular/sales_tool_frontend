import { CanActivateFn } from '@angular/router';

export const hrGuard: CanActivateFn = (route, state) => {
  if(typeof localStorage != 'undefined'){
    const userResp:any = JSON.parse(localStorage.getItem('userResponse') as string);
    if (userResp.roleId == 3)
    return true;
  else
    return false;
  } else {
    return false;
  }
};

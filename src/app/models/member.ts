export interface Member{
    name:string;
	email:string;
	phoneNo:string;
	role:{id:string|number; roleName:string; roleDescription?:string};
}
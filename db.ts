let users:any[] = [];

export function addUser(u:any){
  users.push(u);
}

export function findUser(email:string){
  return users.find(u => u.email === email);
}
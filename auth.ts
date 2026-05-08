import jwt from "jsonwebtoken";

const SECRET = "demo_secret";

export function sign(user:any){
  return jwt.sign(user, SECRET);
}

export function verify(token:string){
  return jwt.verify(token, SECRET);
}
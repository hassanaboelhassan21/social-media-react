import { api } from '../../survices/api';

export type SignUpData = {
  name: string;
  username?: string;
  email: string;
  gender: string;
  dateOfBirth: string;
  password: string;
  rePassword: string;
};

export function signUpRequest(data: SignUpData) {
 
  return api.post("/users/signup", data);
}


export type LoginData = {
  email: string;
  password: string;
};

export function loginRequest(data: LoginData) {
  
  return api.post("/users/signin", data);
}
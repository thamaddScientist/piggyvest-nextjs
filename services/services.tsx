import axios from "axios";
import { LoginResponse, User } from "@/lib/models/users";
import { Project } from "@/lib/models/project";
import { NextResponse } from "next/server";

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
})



export const getUserInfoAPI = async () => {
      try{
      const token = localStorage.getItem('token')
      const response = await api.get('user/get-user');
      // console.log(response)
      return response.data
    }catch(error){
      console.log(error)
    }
}

export const getUserProjectsAPI = async () => {
  const token = localStorage.getItem('token')
  if(!token){
    throw new Error('Token is not present')
  }
      try{
       
      const response = await api.get('projects/user');
      // console.log(response.data)
      return response.data

    }catch(error){
      console.log(error)
    }
}

export const getProjectsAPI = async () => {
  const token = localStorage.getItem('token')
  if(!token){
    throw new Error('Token is not present')
  }
      try{
       
      const response = await api.get('projects/all');
      // console.log(response.data)
      return response.data

    }catch(error){
      console.log(error)
    }
}

export const getProjectsDetailsAPI = async (id: string) => {
  const token = localStorage.getItem('token')
  if(!token){
    throw new Error('Token is not present')
  }
      try{
        console.log(id)
       
      const response = await api.get(`projects/details/${id}`);
      
      return response.data

    }catch(error){
      console.log(error)
    }
}


export const loginAPI = async (email:string, password:string) => {
  try {
    const response = await api.post('user/login', 
      {"email": email,"password": password});
      
    return response
    } catch (error: any) {
    console.error(error);
    if (error.response?.status === 401) {
      return { status: 401, message: "Unauthorized - Invalid credentials" }
    }
    throw error
  }
    
  }


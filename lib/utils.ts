import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { browser } from 'process'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const setCookieData = (key:string,value:string) => {
  document.cookie = `${key}=${value}`
}

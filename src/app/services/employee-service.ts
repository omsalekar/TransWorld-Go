import { Injectable, Service } from '@angular/core';
import { Employee } from './employee';



@Injectable({
  providedIn: 'root'
})

 
export class EmployeeService {

    employee : Employee[]=[]

}

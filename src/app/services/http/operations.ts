import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CalculationResultDto, OperationRequestDto } from '../../models/data-types.model';

@Injectable({
  providedIn: 'root',
})
export class Operations {
  private readonly apiUrl = 'https://localhost:7289';

  constructor(private http: HttpClient) {}

  // Get available operations for a specific operand type (number, string, vector)
  getOperations(operandType: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/operations/${operandType}`);
  }

  // Execute calculation for a specific entity type (numbers, strings, vectors)
  execute(request: OperationRequestDto, entityType: string): Observable<CalculationResultDto> {
    return this.http.post<CalculationResultDto>(`${this.apiUrl}/${entityType}`, request);
  }
}

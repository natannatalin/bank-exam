import { Component, OnInit, signal, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Angular Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';

// Custom Services and Models
import { Operations } from '../../../services/http/operations';
import { CalculationResultDto, OperationRequestDto } from '../../../models/data-types.model';

@Component({
  selector: 'app-vectors',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule
  ],
  templateUrl: './vectors.html',
  styleUrls: ['./vectors.scss']
})
export class Vectors implements OnInit {
  private destroyRef = inject(DestroyRef);

  // Reactive Signals State Drivers
  availableOperations = signal<string[]>([]);
  selectedOperation = signal<string>('');
  
  val1 = signal<string>('');
  val2 = signal<string>('');
  
  resultData = signal<CalculationResultDto | null>(null);
  errorMessage = signal<string>('');

  displayedColumns: string[] = ['Value1', 'Value2', 'Result', 'CreatedAt'];

  constructor(private operationsService: Operations) {}

  ngOnInit(): void {
    // Fetch operations metadata explicitly configured for vectors
    this.operationsService.getOperations('vector')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (ops) => {
          this.availableOperations.set(ops);
          if (ops.length > 0) {
            this.selectedOperation.set(ops[0]); // Auto-select first option
          }
        },
        error: (err) => {
          this.errorMessage.set(err.error?.Error || 'Failed to load vector operations: ' + err.message);
        }
      });
  }

  onCalculate(): void {
    this.errorMessage.set('');
    
    const payload: OperationRequestDto = {
      OperationName: this.selectedOperation(),
      Value1: this.val1(),
      Value2: this.val2()
    };

    // Submits data directly to your C# '/vectors' dynamic endpoint path
    this.operationsService.execute(payload, 'vectors')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.resultData.set(response);
        },
        error: (err) => {
          this.errorMessage.set(err.error?.Error || 'An unexpected vector processing error occurred.');
          this.resultData.set(null);
        }
      });
  }
}

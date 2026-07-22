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
  selector: 'app-numbers',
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
  templateUrl: './numbers.html',
  styleUrls: ['./numbers.scss']
})
export class Numbers implements OnInit {
  // Inject DestroyRef to pass injection context to takeUntilDestroyed inside custom methods
  private destroyRef = inject(DestroyRef);

  // Reactive Signals State Drivers
  availableOperations = signal<string[]>([]);
  selectedOperation = signal<string>('');
  
  val1 = signal<string>('');
  val2 = signal<string>('');
  
  resultData = signal<CalculationResultDto | null>(null);
  errorMessage = signal<string>('');

  // Material Table Header Mapping Configuration
  displayedColumns: string[] = ['Value1', 'Value2', 'Result', 'CreatedAt'];

  constructor(private operationsService: Operations) {}

  ngOnInit(): void {
    // Load enabled operations configuration metadata for numbers
    this.operationsService.getOperations('number')
      .pipe(takeUntilDestroyed(this.destroyRef)) // Clean up subscription on destroy
      .subscribe({
        next: (ops) => {
          this.availableOperations.set(ops);
          if (ops.length > 0) {
            this.selectedOperation.set(ops[0]); // Auto-select first row option
          }
        },
        error: (err) => {
          this.errorMessage.set(err.error?.Error || 'Failed to load operations list: ' + err.message);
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

    // Calls the dynamic endpoint 'numbers' to match your C# route pattern
    this.operationsService.execute(payload, 'numbers')
      .pipe(takeUntilDestroyed(this.destroyRef)) // Clean up subscription on destroy
      .subscribe({
        next: (response) => {
          this.resultData.set(response);
        },
        error: (err) => {
          this.errorMessage.set(err.error?.Error || 'An unexpected computational error occurred.');
          this.resultData.set(null);
        }
      });
  }
}

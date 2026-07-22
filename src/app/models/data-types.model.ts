export interface HistoryDto {
  HistoryId: number;
  OperationId: number;
  OperationName: string;
  OperandName: string;
  Value1: string;
  Value2: string;
  Result: string;
  CreatedAt: string | Date;
}

export interface CalculationResultDto {
  CurrentHistory: HistoryDto;
  MonthlyCountSameKind: number;
  Last3Histories: HistoryDto[];
}

export interface OperationRequestDto {
  OperationName: string;
  Value1: string;
  Value2: string;
}

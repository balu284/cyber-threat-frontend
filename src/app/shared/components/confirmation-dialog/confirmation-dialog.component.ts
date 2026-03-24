import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  warningIcon?: string;
  warningColor?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  template: `
    <h2 mat-dialog-title class="confirm-dialog-title">
      <mat-icon [style.color]="data.warningColor || '#f44336'">
        {{ data.warningIcon || 'warning' }}
      </mat-icon>
      {{ data.title }}
    </h2>
    
    <mat-dialog-content class="confirm-dialog-content">
      <p>{{ data.message }}</p>
    </mat-dialog-content>
    
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>
        {{ data.cancelText || 'Cancel' }}
      </button>
      <button mat-raised-button 
              [color]="data.warningIcon === 'delete' ? 'warn' : 'primary'" 
              [mat-dialog-close]="true">
        {{ data.confirmText || 'Confirm' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .confirm-dialog-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .confirm-dialog-content {
      min-width: 300px;
      padding: 1rem 0;
      color: #666;
      line-height: 1.5;
    }
    mat-dialog-actions {
      padding: 1rem 0 0;
    }
  `]
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}
}
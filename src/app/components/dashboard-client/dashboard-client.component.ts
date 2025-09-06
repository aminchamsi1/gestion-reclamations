import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ReclamationService } from '../../services/reclamation.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-client',
  templateUrl: './dashboard-client.component.html',
  styleUrls: ['./dashboard-client.component.scss'],
  standalone: true, // ensure this if using standalone components
  imports: [CommonModule, ReactiveFormsModule]
})
export class DashboardClientComponent implements OnInit {
  reclamations: any[] = [];
  loading = true;
  error = '';
  showForm = false;
  formMode: 'add' | 'edit' = 'add';
  reclamationForm: FormGroup;
  currentReclamationId: number | null = null;

  constructor(private reclamationService: ReclamationService, private fb: FormBuilder) {
    this.reclamationForm = this.fb.group({
      objet: ['', Validators.required],
      service: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadReclamations();
  }

  loadReclamations(): void {
    this.loading = true;
    this.reclamationService.getClientReclamations().subscribe({
      next: (res: any[]) => {
        this.reclamations = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Impossible de charger les réclamations.';
        this.loading = false;
      }
    });
  }

  openAddForm(): void {
    this.formMode = 'add';
    this.reclamationForm.reset();
    this.showForm = true;
  }

  openEditForm(reclamation: any): void {
    this.formMode = 'edit';
    this.currentReclamationId = reclamation.idR;
    this.reclamationForm.patchValue({
      objet: reclamation.objet,
      service: reclamation.service
    });
    this.showForm = true;
  }

  submitForm(): void {
    if (this.reclamationForm.invalid) return;

    const data = this.reclamationForm.value;

    if (this.formMode === 'add') {
      this.reclamationService.addReclamation(data).subscribe({
        next: () => {
          this.showForm = false;
          this.loadReclamations();
        },
        error: () => alert('Erreur lors de l\'ajout.')
      });
    } else if (this.formMode === 'edit' && this.currentReclamationId) {
      this.reclamationService.updateReclamation(this.currentReclamationId, data).subscribe({
        next: () => {
          this.showForm = false;
          this.loadReclamations();
        },
        error: () => alert('Erreur lors de la modification.')
      });
    }
  }

  deleteReclamation(id: number): void {
    if (!confirm('Voulez-vous vraiment supprimer cette réclamation ?')) return;
    this.reclamationService.deleteReclamation(id).subscribe({
      next: () => this.loadReclamations(),
      error: () => alert('Erreur lors de la suppression.')
    });
  }
}

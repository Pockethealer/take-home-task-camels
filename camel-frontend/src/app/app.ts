import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CamelService } from './services/camel.service';
import { Camel } from './models/camel.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
})
export class App implements OnInit {
  camels: Camel[] = [];
  camelForm: FormGroup;
  editingId: number | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private camelService: CamelService,
    private cdr: ChangeDetectorRef
  ) {
    this.camelForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      humpCount: [1, [Validators.required, Validators.min(1), Validators.max(2)]]
    });
  }

  ngOnInit() { this.loadCamels(); }

  loadCamels() {
    this.camelService.getCamels().subscribe({
      next: (data) => {
        this.camels = data;
        this.cdr.detectChanges();
      },
      error: () => this.errorMessage = "Hiba történt a tevék betöltésekor!"
    });
  }

  onSubmit() {
    if (this.camelForm.invalid) return;
    const camelData = this.camelForm.value;

    if (this.editingId) {
      this.camelService.update(this.editingId, camelData).subscribe(() => this.resetForm());
    } else {
      this.camelService.create(camelData).subscribe(() => this.resetForm());
    }
  }

  edit(camel: Camel) {
    this.editingId = camel.id!;
    this.camelForm.patchValue(camel);
  }

  resetForm() {
    this.editingId = null;
    this.camelForm.reset({ humpCount: 1 });
    this.loadCamels();
  }
}
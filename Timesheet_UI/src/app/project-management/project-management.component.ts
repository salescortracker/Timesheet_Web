import { Component } from '@angular/core';

@Component({
  selector: 'app-project-management',
  standalone: false,
  templateUrl: './project-management.component.html',
  styleUrl: './project-management.component.css'
})
export class ProjectManagementComponent {
project = { name: '', code: '', start: '', end: '', manager: '', budget: 0, description: '' };

  saveProject() {
    console.log('Saved project:', this.project);
  }
  cancel() {
    this.project = { name: '', code: '', start: '', end: '', manager: '', budget: 0, description: '' };
  }
}


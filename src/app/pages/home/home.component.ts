import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskPrioritizerService, type Urgency } from '../../services/task-prioritizer.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  taskName = '';
  urgency: Urgency = 'medium';
  deadline = '';

  constructor(
    private readonly router: Router,
    private readonly taskService: TaskPrioritizerService
  ) {}

  submit(): void {
    const name = this.taskName.trim();
    if (!name) return;
    this.taskService.submit({
      taskName: name,
      urgency: this.urgency,
      deadline: this.deadline
    });
    void this.router.navigate(['/result']);
  }
}

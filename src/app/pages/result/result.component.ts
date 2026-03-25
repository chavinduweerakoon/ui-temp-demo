import { TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TaskPrioritizerService } from '../../services/task-prioritizer.service';

@Component({
  selector: 'app-result',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './result.component.html'
})
export class ResultComponent {
  readonly taskService = inject(TaskPrioritizerService);
  private readonly router = inject(Router);

  constructor() {
    if (!this.taskService.lastResult()) {
      void this.router.navigate(['/']);
    }
  }
}

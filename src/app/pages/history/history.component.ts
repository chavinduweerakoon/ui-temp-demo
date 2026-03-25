import { TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface HistoryRow {
  taskName: string;
  urgency: string;
  deadline: string;
  priority: string;
  when: string;
}

@Component({
  selector: 'app-history',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './history.component.html'
})
export class HistoryComponent {
  /** Mock entries for demo */
  readonly entries: HistoryRow[] = [
    {
      taskName: 'Client contract review',
      urgency: 'high',
      deadline: '2025-03-28',
      priority: 'High Priority',
      when: 'Yesterday'
    },
    {
      taskName: 'Update onboarding docs',
      urgency: 'medium',
      deadline: '2025-04-05',
      priority: 'Medium Priority',
      when: '2 days ago'
    },
    {
      taskName: 'Refactor auth module',
      urgency: 'low',
      deadline: '2025-04-20',
      priority: 'Low Priority',
      when: 'Last week'
    }
  ];
}

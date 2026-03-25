import { Injectable, signal } from '@angular/core';
import { computeRuleBasedPriority, type Urgency } from '../priority-rules';

export type { Urgency };

export interface TaskSubmission {
  taskName: string;
  urgency: Urgency;
  deadline: string;
}

export interface PriorityResult extends TaskSubmission {
  priorityLevel: 'high' | 'medium' | 'low';
  priorityLabel: string;
  summary: string;
}

@Injectable({ providedIn: 'root' })
export class TaskPrioritizerService {
  readonly lastResult = signal<PriorityResult | null>(null);

  submit(task: TaskSubmission): void {
    const rule = computeRuleBasedPriority(task.urgency, task.deadline);
    this.lastResult.set({
      ...task,
      priorityLevel: rule.level,
      priorityLabel: rule.title,
      summary: rule.summary
    });
  }
}

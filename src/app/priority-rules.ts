export type Urgency = 'low' | 'medium' | 'high';

export type DeadlineProximity = 'near' | 'moderate' | 'far';
export type PriorityLevel = 'high' | 'medium' | 'low';

/** Days from today until deadline (can be negative if past). */
export function daysUntilDeadline(isoDate: string): number {
  if (!isoDate) return Number.NaN;
  const end = new Date(isoDate + 'T12:00:00');
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return Math.ceil((end.getTime() - start.getTime()) / 86400000);
}

/**
 * Near: within a few days. Moderate: next couple of weeks. Far: beyond that.
 * Missing deadline is treated as moderate so the form still yields a result.
 */
export function classifyDeadlineProximity(days: number): DeadlineProximity {
  if (Number.isNaN(days)) return 'moderate';
  if (days <= 3) return 'near';
  if (days <= 14) return 'moderate';
  return 'far';
}

export interface RuleBasedPriority {
  level: PriorityLevel;
  title: string;
  summary: string;
}

/**
 * Rule-based priority (client-side only).
 *
 * Core rules:
 * - High urgency + near deadline → High Priority
 * - Medium urgency + moderate deadline → Medium Priority
 * - Low urgency + far deadline → Low Priority
 *
 * Other combinations use small fallback rules so every input maps cleanly.
 */
export function computeRuleBasedPriority(urgency: Urgency, deadlineIso: string): RuleBasedPriority {
  const days = deadlineIso ? daysUntilDeadline(deadlineIso) : Number.NaN;
  const prox = classifyDeadlineProximity(days);

  if (urgency === 'high' && prox === 'near') {
    return {
      level: 'high',
      title: 'High Priority',
      summary: 'High urgency and a near deadline — address this first.'
    };
  }
  if (urgency === 'medium' && prox === 'moderate') {
    return {
      level: 'medium',
      title: 'Medium Priority',
      summary: 'Medium urgency with a moderate timeline — schedule in the normal queue.'
    };
  }
  if (urgency === 'low' && prox === 'far') {
    return {
      level: 'low',
      title: 'Low Priority',
      summary: 'Low urgency and a distant deadline — fit in when you have capacity.'
    };
  }

  if (prox === 'near') {
    return urgency === 'low'
      ? {
          level: 'medium',
          title: 'Medium Priority',
          summary: 'Deadline is soon; even with lower urgency, don’t let it slip.'
        }
      : {
          level: 'high',
          title: 'High Priority',
          summary: 'Time is tight — prioritize alongside other urgent work.'
        };
  }

  if (prox === 'moderate') {
    if (urgency === 'high') {
      return {
        level: 'medium',
        title: 'Medium Priority',
        summary: 'Important, but the deadline is not immediate — plan the next steps.'
      };
    }
    if (urgency === 'low') {
      return {
        level: 'low',
        title: 'Low Priority',
        summary: 'Some runway left and low urgency — defer if heavier work appears.'
      };
    }
    return {
      level: 'medium',
      title: 'Medium Priority',
      summary: 'Balanced urgency and timeline — standard scheduling.'
    };
  }

  if (urgency === 'high') {
    return {
      level: 'medium',
      title: 'Medium Priority',
      summary: 'High importance, but the deadline is still far — track and schedule ahead.'
    };
  }
  if (urgency === 'medium') {
    return {
      level: 'medium',
      title: 'Medium Priority',
      summary: 'Moderate urgency with plenty of time — keep on the backlog with checkpoints.'
    };
  }

  return {
    level: 'low',
    title: 'Low Priority',
    summary: 'Low urgency and a distant deadline — lowest queue pressure.'
  };
}

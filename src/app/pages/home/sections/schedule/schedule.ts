import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CHURCH, telHref } from '../../../../core/data/church';
import { SCHEDULE } from '../../../../core/data/schedule';
import { Icon } from '../../../../shared/components/icon/icon';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-schedule',
  imports: [Icon, Reveal],
  templateUrl: './schedule.html',
  styleUrl: './schedule.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Schedule {
  protected readonly items = SCHEDULE;
  protected readonly hasPending = SCHEDULE.some((i) => i.pending);
  protected readonly phone = CHURCH.phones[0];
  protected readonly tel = telHref;
}

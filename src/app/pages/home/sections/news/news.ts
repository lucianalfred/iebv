import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EVENTS } from '../../../../core/data/events';
import { EventCard } from '../../../../shared/components/event-card/event-card';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-news',
  imports: [EventCard, SectionHeading, Reveal],
  template: `
    <section id="eventos" class="section" aria-labelledby="eventos-title">
      <div class="container">
        <app-section-heading eyebrow="Notícias e eventos" script="o que acontece" title="A vida da igreja" headingId="eventos-title"
          intro="Celebrações, cultos especiais e acções ao serviço da comunidade da Bela Vista." />
        <div class="card-grid card-grid--3">
          @for (event of events; track event.slug) {
            <app-event-card [event]="event" appReveal />
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class News {
  protected readonly events = EVENTS;
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURED_LABS, LEARNING_DOMAINS } from '../../data/learning-content';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly labs = FEATURED_LABS;
  readonly domains = LEARNING_DOMAINS;
}

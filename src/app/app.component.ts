import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { GameComponent } from './game/game.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [MatButtonModule, GameComponent]
})
export class AppComponent {
  title = 'tic-tac-toe';
}

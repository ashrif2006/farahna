
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { Home } from './pages/home/home';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Navbar, Home],
  templateUrl: './app.html',
})
export class App {}

import { Component, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LoadingService } from '../../../core/services/loading';

@Component({
  selector: 'app-loading-bar',
  imports: [MatProgressBarModule],
  templateUrl: './loading-bar.html',
  styleUrl: './loading-bar.scss',
})
export class LoadingBar {
  loading = inject(LoadingService);
}
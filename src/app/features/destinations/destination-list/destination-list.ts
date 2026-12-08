import { Component, inject } from '@angular/core';
import { DestinationService } from '../../../services/destination.service';

@Component({
  selector: 'app-destination-list',
  imports: [],
  templateUrl: './destination-list.html',
  styleUrl: './destination-list.scss',
})
export class DestinationList {
  private destinationService = inject(DestinationService);

  constructor() {
    this.destinationService.getAll().subscribe((d) => console.log('all', d));
    this.destinationService.getAll({ category: 'Fort' }).subscribe((d) => console.log('forts', d));
    this.destinationService.getAll({ search: 'temple' }).subscribe((d) => console.log('search', d));
    this.destinationService.getById(1).subscribe((d) => console.log('hampi', d));
  }
}
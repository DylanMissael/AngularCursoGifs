import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GifListItem } from "./gif-list-item/gif-list-item.component";

@Component({
  selector: 'app-gif-list',
  imports: [GifListItem],
  templateUrl: './gif-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifList {
  imagenesList = input.required<String[]>();
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SideMenuHeader } from "../side-menu-header/side-menu-header.component";
import { SideMenuOptions } from "../side-menu-options/side-menu-options";

@Component({
  selector: 'side-menu',
  imports: [SideMenuHeader, SideMenuOptions],
  templateUrl: './side-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenu {}

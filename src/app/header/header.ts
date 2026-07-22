import { Component } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-header',
  imports: [
    RouterModule,
    RouterLink,
    MatToolbarModule,
    MatListModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}

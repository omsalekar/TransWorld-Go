import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { LoadingBar } from './shared/components/loading-bar/loading-bar';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, LoadingBar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}


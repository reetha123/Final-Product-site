import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./card/card";
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi"
  person={
    name: 'Reet',
    phoneno:'34556 6789',
    age:'19',
  
  
  }
  protected readonly title = signal('secondproject');
}

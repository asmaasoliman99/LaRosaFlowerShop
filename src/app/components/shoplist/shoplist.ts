import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardShop } from '../cardshop/cardshop';

@Component({
  selector: 'app-shoplist',
  standalone: true,
  imports: [CommonModule, FormsModule, CardShop],
  templateUrl: './shoplist.html',
  styleUrl: './shoplist.css',
})
export class Shoplist {
  searchWord: string = '';

  constructor() {
  }
}

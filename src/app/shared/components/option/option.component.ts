import { Component, Input } from '@angular/core';
import { Option } from '../../interfaces/systemResponses.interface';

@Component({
  selector: 'app-option',
  templateUrl: './option.component.html',
  styleUrls: ['./option.component.css']
})
export class OptionComponent {
  @Input() option!: Option;

  constructor() { }
}

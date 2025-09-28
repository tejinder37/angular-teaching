import {
  Component,
  EventEmitter,
  Input,
  numberAttribute,
  OnInit,
  Output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

// decorators
@Component({
  selector: 'app-first',
  imports: [FormsModule],
  templateUrl: './first.html',
  styleUrl: './first.css',
})
export class First implements OnInit {
  @Input({ required: true, alias: 'sm' }) summary: string = '';
  @Input() name: string = '';
  @Input({ transform: numberAttribute }) val!: number;
  @Output() sendValue = new EventEmitter<string>();

  data: string = '';

  ngOnInit(): void {
    console.log('val', this.val);
    console.log('typeOf', typeof this.val);
  }

  onDataChange(newData: string) {
    console.log(newData);
    // emit is used to pass data or emit data from child to parent.
    console.log('sending data to parent');

    this.sendValue.emit(newData);
  }
}

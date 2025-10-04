import { Component, model, input, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.html',
  styleUrl: './input.scss',
})
export class Input implements AfterViewInit {
  @ViewChild('inputElement', { static: true }) inputElement!: ElementRef<HTMLInputElement>;

  value = model('');
  placeholder = input<string>('Enter text...');
  disabled = input<boolean>(false);
  type = input<'text' | 'email' | 'password' | 'search'>('text');
  size = input<'small' | 'medium' | 'large'>('medium');
  autoFocus = input<boolean>(false);
  maxLength = input<number | undefined>(undefined);
  required = input<boolean>(false);
  readonly = input<boolean>(false);

  ngAfterViewInit() {
    if (this.autoFocus()) {
      setTimeout(() => {
        this.inputElement.nativeElement.focus();
      }, 100);
    }
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }

  get inputClasses() {
    const classes = ['input-field'];

    if (this.size() !== 'medium') {
      classes.push(this.size());
    }

    return classes.join(' ');
  }

  focus() {
    this.inputElement.nativeElement.focus();
  }

  blur() {
    this.inputElement.nativeElement.blur();
  }
}

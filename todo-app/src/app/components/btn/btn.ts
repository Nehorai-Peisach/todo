import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-btn',
  imports: [],
  templateUrl: './btn.html',
  styleUrl: './btn.scss',
})
export class Btn {
  text = input.required<string>();
  disabled = input<boolean>(false);
  variant = input<'primary' | 'secondary' | 'outline'>('primary');
  size = input<'small' | 'medium' | 'large'>('medium');
  loading = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');

  onClick = output<void>();

  onClickHandler() {
    if (!this.disabled() && !this.loading()) {
      this.onClick.emit();
    }
  }

  get buttonClasses() {
    const classes = ['btn'];

    if (this.variant() !== 'primary') {
      classes.push(this.variant());
    }

    if (this.size() !== 'medium') {
      classes.push(this.size());
    }

    if (this.loading()) {
      classes.push('loading');
    }

    return classes.join(' ');
  }
}

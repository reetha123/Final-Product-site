import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contact.html',
    styleUrl: './contact.css',
})
export class Contact {
    onSubmit(form: any) {
        console.log('Form Submitted!', form);
        alert('Thank you for contacting us!');
    }
}

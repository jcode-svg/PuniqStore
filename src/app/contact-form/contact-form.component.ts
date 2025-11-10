import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent {
  formData = {
    name: '',
    email: '',
    houseNumber: '',
    street: '',
    landmark: '',
    state: '',
    quantity: 1,
    message: ''
  };

  sendToEmail() {
    const serviceID = 'service_crj3ryk';
    const templateID = 'template_2ophrfu';
    const publicKey = 'nsCWuoXlGf0QZMJm0';

    const params = {
      from_name: this.formData.name,
      from_email: this.formData.email,
      house_number: this.formData.houseNumber,
      street: this.formData.street,
      landmark: this.formData.landmark,
      state: this.formData.state,
      quantity: this.formData.quantity,
      message: this.formData.message
    };

    emailjs.send(serviceID, templateID, params, { publicKey })
      .then(() => alert('✅ Message sent successfully!'))
      .catch((err) => alert('❌ Failed to send message: ' + err.text));
  }

  openWhatsApp() {
    const phoneNumber = '0708494957'; // No "+" sign
    const message = encodeURIComponent("Hello, I’d like to make an inquiry.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  }
}
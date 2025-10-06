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
    message: ''
  };

  sendToEmail() {
    const serviceID = 'service_crj3ryk';
    const templateID = 'template_2ophrfu';
    const publicKey = 'nsCWuoXlGf0QZMJm0';

    const params = {
      from_name: this.formData.name,
      from_email: this.formData.email,
      message: this.formData.message
    };

    emailjs.send(serviceID, templateID, params, { publicKey })
      .then(() => alert('Email sent successfully!'))
      .catch((err) => alert('Failed to send email: ' + err.text));
  }
}
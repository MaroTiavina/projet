import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SupportService, FAQItem, GuideItem, ContactRequest } from '../../core/services/support.service';

@Component({
    selector: 'app-support',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './support.component.html',
    styleUrls: ['./support.component.scss']
})
export class SupportComponent implements OnInit {
    faqs: FAQItem[] = [];
    filteredFaqs: FAQItem[] = [];
    guides: GuideItem[] = [];

    searchTerm: string = '';
    isSubmitting: boolean = false;
    submitSuccess: boolean = false;

    contactData: ContactRequest = {
        name: '',
        email: '',
        subject: 'Problème technique',
        message: ''
    };

    currentOpenFaqId: number | null = null;

    constructor(private supportService: SupportService) { }

    ngOnInit() {
        this.supportService.getFAQs().subscribe((data: FAQItem[]) => {
            this.faqs = data;
            this.filteredFaqs = data;
        });

        this.supportService.getGuides().subscribe((data: GuideItem[]) => {
            this.guides = data;
        });
    }

    filterFaqs() {
        if (!this.searchTerm) {
            this.filteredFaqs = this.faqs;
        } else {
            const term = this.searchTerm.toLowerCase();
            this.filteredFaqs = this.faqs.filter(faq =>
                faq.question.toLowerCase().includes(term) ||
                faq.answer.toLowerCase().includes(term)
            );
        }
        // Automatically open first result if searching
        if (this.searchTerm && this.filteredFaqs.length > 0) {
            this.currentOpenFaqId = this.filteredFaqs[0].id;
        }
    }

    toggleFaq(id: number) {
        if (this.currentOpenFaqId === id) {
            this.currentOpenFaqId = null;
        } else {
            this.currentOpenFaqId = id;
        }
    }

    onSubmit(form: NgForm) {
        if (form.valid) {
            this.isSubmitting = true;
            this.supportService.submitContact(this.contactData).subscribe((success: boolean) => {
                this.isSubmitting = false;
                this.submitSuccess = true;
                form.resetForm();
                this.contactData = { name: '', email: '', subject: 'Problème technique', message: '' };

                setTimeout(() => {
                    this.submitSuccess = false;
                }, 5000);
            });
        }
    }
}

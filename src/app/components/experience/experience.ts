import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  standalone: true, // if using standalone components (recommended in modern Angular)
})
export class ExperienceComponent implements OnInit {
  // Current role start date (you can adjust if needed)
  currentRoleStartDate = new Date('2025-09-01'); // Sep 1, 2025 (adjust exact date if known)

  // Computed experience string
  experienceDuration: string = '';

  ngOnInit(): void {
    this.experienceDuration = this.calculateExperience(this.currentRoleStartDate);
  }

  /**
   * Calculates experience duration in "X years Y months" format
   * @param startDate Date when the role started
   * @returns Formatted string like "1 year 3 months" or "6 months"
   */
  calculateExperience(startDate: Date): string {
    const now = new Date();
    
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();

    // Adjust years if months are negative
    if (months < 0) {
      years--;
      months += 12;
    }

    // Add current month if day has passed (more accurate)
    if (now.getDate() < startDate.getDate()) {
      months--;
      if (months < 0) {
        years--;
        months += 12;
      }
    }

    const parts: string[] = [];

    if (years > 0) {
      parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
    }

    if (months > 0) {
      parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
    }

    // If less than 1 month, show "Less than a month"
    if (parts.length === 0) {
      return 'Less than a month';
    }

    return parts.join(' ');
  }
}
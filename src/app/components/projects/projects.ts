import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  category: string;
  githubLink: string;
}

@Component({
  selector: 'app-projects',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent {
  
  allProjects: Project[] = [
    {
      title: 'Movie Booking App',
      description: 'Full-stack movie ticketing application with real-time seat selection, payment integration, and user management dashboard.',
      technologies: ['C#', 'ASP.NET', 'Angular', 'SQL Server'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/MovieBookingApp'
    },
    {
      title: 'NammaOoru',
      description: 'Community-driven platform for local business discovery and reviews with geolocation features and advanced filtering.',
      technologies: ['C#', 'ASP.NET Core', 'Angular', 'PostgreSQL'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/NammaOoru'
    },
    {
      title: 'Moodly',
      description: 'Mental wellness tracking application with mood analytics, journaling features, and personalized recommendations.',
      technologies: ['C#', '.NET', 'Angular', 'MongoDB'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/Moodly'
    },
    {
      title: 'LibriSmart',
      description: 'Digital library management system with book cataloging, borrowing system, and inventory tracking.',
      technologies: ['C#', 'Entity Framework', 'Angular', 'SQL Server'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/LibriSmart'
    },
    {
      title: 'LibriSmart - Library Management System',
      description: 'Comprehensive library management platform with automated circulation, member management, and reporting dashboards.',
      technologies: ['C#', 'ASP.NET', 'Angular', 'SQL Server'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/LibriSmart-Library-Management-System'
    },
    {
      title: 'Lung Cancer Detection',
      description: 'Machine learning model for early detection of lung cancer from CT scan images using deep learning algorithms.',
      technologies: ['MATLAB', 'Image Processing', 'Machine Learning'],
      category: 'FSE',
      githubLink: 'https://github.com/muralikatta12/Lung_Cancer_Detection'
    },
  ];

  selectedCategory: string = 'All';
  categories: string[] = ['All', 'FSE'];

  get filteredProjects(): Project[] {
    if (this.selectedCategory === 'All') {
      return this.allProjects;
    }
    return this.allProjects.filter(project => project.category === this.selectedCategory);
  }

  filterProjects(category: string): void {
    this.selectedCategory = category;
  }
}
import { Injectable } from '@angular/core';

export type CourseItem = {
  id: number;
  courseName: string;
  category: string;
  instructor: string;
  description: string;
  progress: number;  
  status: string;    
  action: string;    
};

@Injectable({
  providedIn: 'root'
})
export class TableserviceService {

  constructor() {}

  // 原始课程列表
  getCourses(): CourseItem[] {
    return [
      {
        id: 1,
        courseName: 'AngularJS',
        category: 'Frontend Development',
        instructor: 'Brad Traversy',
        description: 'Master Angular 5 from the basics...',
        progress: 85,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 2,
        courseName: 'CodeIgniter',
        category: 'Backend Development',
        instructor: 'InsideCodeMedia',
        description: 'Learn PHP CodeIgniter and understand…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 3,
        courseName: 'Laravel',
        category: 'Backend Development',
        instructor: 'JuanD MeGon',
        description: 'Build a RESTful API for a market…',
        progress: 10,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 4,
        courseName: 'Node.js Fundamentals',
        category: 'Backend Development',
        instructor: 'Anthony Alicia',
        description: 'Dive deep into Node.js runtime...',
        progress: 65,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 5,
        courseName: 'Sketch Basics',
        category: 'UI/UX Design',
        instructor: 'Joseph Angelo Tobias',
        description: 'Learn UI wireframing with Sketch...',
        progress: 40,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 6,
        courseName: 'Bootstrap 5 Mastery',
        category: 'Web Design',
        instructor: 'Janice Carroll',
        description: 'Become proficient in Bootstrap 5…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 7,
        courseName: 'Firebase for Web',
        category: 'Backend Development',
        instructor: 'Sara Perkins',
        description: 'Learn Firebase Auth and Firestore…',
        progress: 73,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 8,
        courseName: 'GitHub Essentials',
        category: 'Version Control',
        instructor: 'Sean Perkins',
        description: 'Master Git branching and GitHub…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 9,
        courseName: 'HTML5 & CSS3',
        category: 'Web Development',
        instructor: 'Wayne Patel',
        description: 'Modern HTML & CSS fundamentals…',
        progress: 55,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 10,
        courseName: 'Principle for Interaction',
        category: 'Interaction Design',
        instructor: 'Joshua Burton',
        description: 'Learn animation principles in UI…',
        progress: 20,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 11,
        courseName: 'React.js Crash Course',
        category: 'Frontend Development',
        instructor: 'Brad Traversy',
        description: 'Learn React hooks and components…',
        progress: 90,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 12,
        courseName: 'Vue.js Essentials',
        category: 'Frontend Development',
        instructor: 'Evan Brooks',
        description: 'Core Vue concepts and composition…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 13,
        courseName: 'TypeScript for Beginners',
        category: 'Programming',
        instructor: 'Michael Connor',
        description: 'Strong typing in JavaScript…',
        progress: 48,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 14,
        courseName: 'Python Basics',
        category: 'Programming',
        instructor: 'Laura Chen',
        description: 'Fundamentals of Python 3…',
        progress: 80,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 15,
        courseName: 'Advanced Python',
        category: 'Programming',
        instructor: 'Laura Chen',
        description: 'Decorators, generators, OOP…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 16,
        courseName: 'Django REST Framework',
        category: 'Backend Development',
        instructor: 'Kevin Howard',
        description: 'API development with DRF…',
        progress: 35,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 17,
        courseName: 'Flask Microservices',
        category: 'Backend Development',
        instructor: 'Kevin Howard',
        description: 'Build microservices with Flask…',
        progress: 10,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 18,
        courseName: 'SQL Masterclass',
        category: 'Database',
        instructor: 'Maria Gonzalez',
        description: 'Master SQL joins, indexes…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 19,
        courseName: 'PostgreSQL for Developers',
        category: 'Database',
        instructor: 'Jeremy Clark',
        description: 'Work with advanced Postgres…',
        progress: 68,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 20,
        courseName: 'MongoDB Complete Guide',
        category: 'Database',
        instructor: 'Alison Moore',
        description: 'Learn NoSQL data modeling…',
        progress: 95,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 21,
        courseName: 'Cybersecurity Basics',
        category: 'Security',
        instructor: 'Nathan Boyd',
        description: 'Network attacks and defense…',
        progress: 12,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 22,
        courseName: 'Ethical Hacking',
        category: 'Security',
        instructor: 'Nathan Boyd',
        description: 'Pen-testing tools and methods…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 23,
        courseName: 'UI Design with Figma',
        category: 'UI/UX Design',
        instructor: 'Emily Torres',
        description: 'Auto-layout, prototyping…',
        progress: 85,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 24,
        courseName: 'UX Research Fundamentals',
        category: 'UI/UX Design',
        instructor: 'Emily Torres',
        description: 'User interviews and testing…',
        progress: 55,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 25,
        courseName: 'AWS Cloud Practitioner',
        category: 'Cloud',
        instructor: 'James Carter',
        description: 'Learn AWS global infrastructure…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 26,
        courseName: 'AWS Serverless',
        category: 'Cloud',
        instructor: 'James Carter',
        description: 'Lambda, API Gateway, DynamoDB…',
        progress: 65,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 27,
        courseName: 'Google Cloud Basics',
        category: 'Cloud',
        instructor: 'Sophia Lin',
        description: 'Work with GCP compute and storage…',
        progress: 22,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 28,
        courseName: 'Azure Fundamentals',
        category: 'Cloud',
        instructor: 'Jason White',
        description: 'Intro to Microsoft Azure…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 29,
        courseName: 'Kubernetes from Zero',
        category: 'DevOps',
        instructor: 'Arnold Wheeler',
        description: 'K8s deployments, services…',
        progress: 77,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 30,
        courseName: 'Docker Deep Dive',
        category: 'DevOps',
        instructor: 'Arnold Wheeler',
        description: 'Containers, images, compose…',
        progress: 33,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 31,
        courseName: 'CI/CD with GitHub Actions',
        category: 'DevOps',
        instructor: 'Tina Evans',
        description: 'Build and deploy pipelines…',
        progress: 48,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 32,
        courseName: 'Linux for Developers',
        category: 'Operating System',
        instructor: 'Tina Evans',
        description: 'Linux CLI and shell scripting…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 33,
        courseName: 'Go Programming',
        category: 'Programming',
        instructor: 'Felix Romero',
        description: 'Learn Go routines and channels…',
        progress: 10,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 34,
        courseName: 'Rust Essentials',
        category: 'Programming',
        instructor: 'Felix Romero',
        description: 'Memory safety & ownership…',
        progress: 92,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 35,
        courseName: 'AI Introduction',
        category: 'AI & ML',
        instructor: 'Olivia Hayes',
        description: 'Learn ML basics and workflow…',
        progress: 44,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 36,
        courseName: 'Machine Learning',
        category: 'AI & ML',
        instructor: 'Olivia Hayes',
        description: 'Supervised and unsupervised ML…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 37,
        courseName: 'Deep Learning Basics',
        category: 'AI & ML',
        instructor: 'Andrew Lopez',
        description: 'Neural networks from scratch…',
        progress: 76,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 38,
        courseName: 'TensorFlow Hands-on',
        category: 'AI & ML',
        instructor: 'Andrew Lopez',
        description: 'Implement deep learning models…',
        progress: 60,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 39,
        courseName: 'Data Visualization',
        category: 'Data Science',
        instructor: 'Samantha West',
        description: 'Charts with D3 and Chart.js…',
        progress: 28,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 40,
        courseName: 'Pandas Complete Bootcamp',
        category: 'Data Science',
        instructor: 'Samantha West',
        description: 'Data cleaning and analysis…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 41,
        courseName: 'Excel for Analysts',
        category: 'Data Science',
        instructor: 'Andrew Scott',
        description: 'Pivot tables & formulas…',
        progress: 52,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 42,
        courseName: 'Power BI Dashboards',
        category: 'Data Science',
        instructor: 'Andrew Scott',
        description: 'Interactive dashboards…',
        progress: 90,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 43,
        courseName: 'Blockchain Basics',
        category: 'Crypto',
        instructor: 'Henry Miles',
        description: 'Understanding smart contracts…',
        progress: 65,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 44,
        courseName: 'Solidity for Beginners',
        category: 'Crypto',
        instructor: 'Henry Miles',
        description: 'Build Ethereum smart contracts…',
        progress: 5,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 45,
        courseName: 'Unity Game Development',
        category: 'Game Development',
        instructor: 'Carlos Rivera',
        description: '2D & 3D game mechanics…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 46,
        courseName: 'Unreal Engine Essentials',
        category: 'Game Development',
        instructor: 'Carlos Rivera',
        description: 'Blueprints and game physics…',
        progress: 72,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 47,
        courseName: '3D Modeling with Blender',
        category: 'Graphics Design',
        instructor: 'Natalie Brooks',
        description: 'Modeling techniques & rendering…',
        progress: 18,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 48,
        courseName: 'Adobe Illustrator',
        category: 'Graphics Design',
        instructor: 'Natalie Brooks',
        description: 'Vector illustration essentials…',
        progress: 33,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 49,
        courseName: 'Adobe Photoshop Mastery',
        category: 'Graphics Design',
        instructor: 'Paul Henderson',
        description: 'Photo editing & compositing…',
        progress: 91,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 50,
        courseName: 'Photography Essentials',
        category: 'Photography',
        instructor: 'Paul Henderson',
        description: 'Camera settings and composition…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 51,
        courseName: 'iOS App Development',
        category: 'Mobile Development',
        instructor: 'Taylor Reed',
        description: 'Build apps with Swift & SwiftUI…',
        progress: 68,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 52,
        courseName: 'Android App Development',
        category: 'Mobile Development',
        instructor: 'Taylor Reed',
        description: 'Learn Kotlin and Jetpack Compose…',
        progress: 84,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 53,
        courseName: 'React Native Essentials',
        category: 'Mobile Development',
        instructor: 'Daniel Wells',
        description: 'Build cross-platform apps…',
        progress: 30,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 54,
        courseName: 'Flutter Complete Guide',
        category: 'Mobile Development',
        instructor: 'Daniel Wells',
        description: 'Learn Dart and Flutter widgets…',
        progress: 96,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 55,
        courseName: 'C# Fundamentals',
        category: 'Programming',
        instructor: 'Oliver Knight',
        description: 'Learn OOP and LINQ basics…',
        progress: 42,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 56,
        courseName: 'Java Programming',
        category: 'Programming',
        instructor: 'Oliver Knight',
        description: 'Learn Java OOP and collections…',
        progress: 79,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 57,
        courseName: 'C++ Zero to Hero',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Pointers, classes, STL…',
        progress: 100,
        status: 'Done',
        action: 'Claim Reward'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      {
        id: 58,
        courseName: 'Algorithms & Data Structures',
        category: 'Programming',
        instructor: 'Linda Ramirez',
        description: 'Master sorting, trees, graphs…',
        progress: 15,
        status: 'Ongoing',
        action: 'Continue'
      },
      

    ];
  }

  getPagedCourses(pageSize: number = 11): CourseItem[][] {
    const all = this.getCourses();
    const pages: CourseItem[][] = [];

    for (let i = 0; i < all.length; i += pageSize) {
      pages.push(all.slice(i, i + pageSize));
    }

    return pages;
  }

}



# Personal Academic Profile Website

## Overview

This project is a personal academic profile website developed to present my academic background, technical skills, projects, and professional interests.

The website is inspired by the NIH Biosketch format and adapted to showcase my academic journey as a Software Engineering student at Mbarara University of Science and Technology (MUST), Uganda.

It provides visitors with an organized way to learn about my education, developing technical abilities, academic projects, and contact information.

## Objectives

- Present my academic background and personal profile.
- Showcase my developing technical skills and academic projects.
- Demonstrate practical knowledge of HTML, CSS, and JavaScript.
- Provide a simple and accessible way for visitors to contact me.
- Practise version control and website deployment using GitHub Pages.

## Technologies Used

The website was developed using:

- **HTML5:** Provides the structure and content of the website.
- **CSS3:** Controls the website's appearance, layout, responsiveness, and styling.
- **JavaScript:** Handles interactive functionality, mobile navigation, automatic copyright year updates, and contact form submission.
- **Formspree:** Processes contact form submissions and forwards messages to the configured email address.
- **Git and GitHub:** Used for source code management and version control.
- **GitHub Pages:** Used to host and publish the website online.

## Website Sections

The website contains the following sections:

1. **Introduction:** Presents my name, academic identity, and profile photograph.
2. **Personal Statement:** Describes my academic journey, interests, and goals.
3. **Education and Training:** Presents my university and academic programme.
4. **Experience and Skills:** Highlights my developing technical skills and technologies.
5. **Contributions to Science and Technology:** Showcases selected academic projects and practical learning experiences.
6. **Research and Professional Interests:** Presents areas of technology that interest me.
7. **Contact:** Allows visitors to submit messages through an online contact form.

## Selected Academic Projects

### 1. Bakery Management System
A Java-based desktop application supported by a MySQL relational database. It focuses on managing bakery operations, including products, ingredients, suppliers, purchases, sales, payments, and expenses.

### 2. Smart Campus Network Monitoring and Outage Detection System
A proposed university system intended to help users report and understand network interruptions across different campus locations.

### 3. Personal Academic Profile Website
A responsive website developed to present my academic profile, skills, projects, and professional interests.

## Contact Form Integration

The website uses **Formspree** to process messages submitted through the contact form.

When a visitor completes the form:

1. JavaScript validates the required form fields.
2. The form data is collected using the JavaScript `FormData` interface.
3. The data is submitted to Formspree using the Fetch API.
4. Formspree processes the submission and forwards it to the configured email address.
5. The website displays a success or error message depending on the submission result.

The contact form uses a Formspree endpoint configured in `index.html`.

## Project Structure

```text
Academic-Profile/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
    ├── must-logo.png
    └── professional pic.png
```

## Running the Website Locally

To view the website on your computer:

1. Clone or download the project repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Ensure that all project files and the `images` folder are present.
4. Open `index.html` using the VS Code Live Server extension.
5. View the website in your browser.

## Deployment

The website is hosted using **GitHub Pages**.

GitHub Pages publishes the website directly from the configured GitHub repository and branch.

Changes made to the website can be published by committing and pushing the updated files to the configured branch.

## Author

**Edwine Levi Matovu**

Bachelor of Software Engineering Student

Mbarara University of Science and Technology (MUST)

Uganda

## Project Purpose

This website was developed as an academic project to demonstrate practical application of web development technologies, personal academic presentation, JavaScript functionality, version control, and website deployment.
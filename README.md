# ImageGen: AI Image Generation App

ImageGen is a web application built with **Next.js** that allows users to create unique images using text prompts. It leverages the **GPT-4 Image Generation API** to convert your creative ideas into visual art. The app is a showcase of modern web development best practices, including efficient state management, reusable components, and secure API handling.

## Key Features

* **AI Image Generation:** Input a text prompt and generate a unique image using the GPT-4 Image Generation API.
* **Image Gallery:** View a history of all the images you've generated in the current session.
* **Responsive UI:** The application is fully responsive and works seamlessly on both desktop and mobile devices.
* **Custom Hooks:** Reusable custom hooks are used to abstract logic for fetching data, ensuring a clean and maintainable codebase.
* **Secure API Handling:** API keys are stored securely in environment variables and are accessed via a server-side API route to prevent exposure on the client side.
* **Type Safety:** The entire project is built with **TypeScript** to ensure type safety and reduce potential errors.

## Technologies Used

* **Next.js (v13+):** The React framework for production.
* **React (v18+):** The JavaScript library for building user interfaces.
* **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript.
* **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
* **GPT-4 API:** The image generation service used to create images from text prompts.
* **RapidAPI:** The platform used to access the GPT-4 API.

## Project Structure

alx-project-0x07/
├── components/
│   ├── common/
│   │   └── ImageCard.tsx
│   └── layouts/
│       ├── Footer.tsx
│       ├── Header.tsx
│       └── Layout.tsx
├── constants/
│   └── index.ts
├── hooks/
│   └── useFetchData.ts
├── interfaces/
│   └── index.ts
├── pages/
│   ├── api/
│   │   └── generate-image.ts
│   ├── _app.tsx
│   └── index.tsx
├── public/
└── styles/
└── globals.css


## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

* Node.js (v14 or later)
* A GPT-4 API key from RapidAPI.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone alx-project-0x05-setup.git
    cd alx-project-0x07
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root directory of your project and add your GPT-4 API key:

    ```env
    NEXT_PUBLIC_GPT_API_KEY="YOUR_API_KEY_HERE"
    ```

### Running the App

Start the development server with the following command:

```bash
npm run dev
The application will be accessible at http://localhost:3000.

Learning Journey
This project was developed incrementally, from a basic setup to a fully functional application, to demonstrate key concepts in React and Next.js. Each version (0x07 through 0x13) builds upon the previous, focusing on different learning objectives:

0x07: Initial Setup - Project scaffolding and basic component layout.

0x08: State Management - Introduction of useState to manage application state.

0x09: Environment Configuration - Securely managing API keys with environment variables.

0x10: API Integration - Writing a server-side API route to interact with the GPT-4 API.

0x11: Image Tracking - Storing and displaying a history of generated images.

0x12-0x13: Custom Hooks - Refactoring API logic into a reusable useFetchData custom hook.

Future Enhancements
User Authentication: Implement user accounts to save and manage image history.

Persistent Storage: Save generated images to a database for long-term access.

Advanced Error Handling: Provide more detailed error messages and user feedback.

Image Editing: Add tools for users to modify generated images.

Social Sharing: Allow users to share their creations on social media.
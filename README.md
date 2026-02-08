
# Book of Business

A web application to upload, validate, and manage client records from CSV files.

## 🛠️ Tech Stack

-   **Next.js 14** (App Router & Server Actions)
    
-   **Prisma** + **PostgreSQL**
    
-   **Tailwind CSS**
    
-   **Zod** (Validation) + **PapaParse** (CSV Parsing)
    

----------

## 📂 Project Structure

-   `/src/actions`: Server-side logic for data processing.
    
-   `/src/components`: UI components (Table, Upload Form, Modals).
    
-   `/src/lib`: Database client and data mapping utilities.
    
-   `/prisma`: Data models and database configuration.
    

----------

## 🚀 How to Run

### Using Docker 

1.  Run the following command to build and start the app:
    
    Bash
    
    ```
    docker-compose up --build
    
    ```
    
2.  Open your browser at: `http://localhost:3000`
    
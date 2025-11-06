# Students and Companies Backend

## Prerequisites

I'm using Windows with [WSL2](https://learn.microsoft.com/en-us/windows/wsl/install) to run a Linux distro directly on Windows

- Linux (I used Ubuntu 22.04 with WSL2)
- [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/)

### Installation Step

This guide will walk you through setting up your environment on a Windows machine using WSL2, Docker Desktop, and other necessary tools to run the Students and Companies Backend project.

#### Step 1: Install WSL2

1. **Enable WSL2:**
   - Open PowerShell as Administrator and run:
     ```powershell
     wsl --install
     ```
   - This command will install WSL and set WSL2 as the default version.

2. **Restart Your Computer:**
   - After the installation is complete, restart your computer.

3. **Install a Linux Distribution:**
   - Open Microsoft Store and search for "Ubuntu 22.04 LTS".
   - Click on "Get" to install the distribution.
   - Once installed, open Ubuntu from the Start menu.

4. **Set Up Ubuntu:**
   - When you open Ubuntu for the first time, it will ask you to create a new user and password. Follow the prompts to complete the setup.

#### Step 2: Configure the Environment

1. **Update and Upgrade Packages:**
   - Open your Ubuntu terminal and run:
     ```bash
     sudo apt update && sudo apt upgrade -y
     ```

2. **Install Necessary Libraries:**
   - Install `curl`, `git`, and `build-essential`:
     ```bash
     sudo apt install -y curl git build-essential
     ```

3. **Install Node.js and npm:**
   - Install Node.js using the NodeSource repository:
     ```bash
     curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
     sudo apt install -y nodejs
     ```
   - Verify the installation:
     ```bash
     node -v
     npm -v
     ```

#### Step 3: Install Docker Desktop

1. **Download Docker Desktop:**
   - Go to the [Docker Desktop download page](https://www.docker.com/products/docker-desktop) and download the installer for Windows.

2. **Install Docker Desktop:**
   - Run the installer and follow the on-screen instructions.
   - During the installation, ensure that the option to use WSL2 is selected.

3. **Start Docker Desktop:**
   - After installation, start Docker Desktop from the Start menu.
   - Docker Desktop will automatically configure itself to use WSL2.

4. **Verify Docker Installation:**
   - Open your Ubuntu terminal and run:
     ```bash
     docker --version
     docker-compose --version
     ```

#### Step 4: Clone the Repository

1. **Clone the Repository:**
   - In your Ubuntu terminal, run:
     ```bash
     git clone git@github.com:felixsrp/RojasJinLe.git
     cd RojasJinLe/backend/
     ```

2. **Copy Environment Variables:**
   - Copy the example environment file:
     ```bash
     cp .env.example .env
     ```

#### Step 5: Run Docker Containers

1. **Start Docker Containers:**
   - Ensure Docker Desktop is running.
   - In your Ubuntu terminal, run:
     ```bash
     docker compose up -d postgres adminer maildev
     ```

#### Step 6: Install Project Dependencies

1. **Install npm Dependencies:**
   - In your Ubuntu terminal, run:
     ```bash
     npm install
     ```

#### Step 7: Run Database Migrations

1. **Run Migrations:**
   - In your Ubuntu terminal, run:
     ```bash
     npm run migration:run
     ```

#### Step 8: Seed the Database

1. **Run Seeds:**
   - In your Ubuntu terminal, run:
     ```bash
     npm run seed:run:relational
     ```

#### Step 9: Start the Development Server

1. **Start the Server:**
   - In your Ubuntu terminal, run:
     ```bash
     npm run start:dev
     ```

2. **Access the Application:**
   - Open your browser and go to [http://localhost:3000](http://localhost:3000).

 #### Step 10: Populate with mock data

1. **Start the Server:**
   - In your Ubuntu terminal, run:
     ```bash
     npm run start:dev
     ```

2. **Run the mock data script:**
   - In your Ubuntu terminal, run:
     ```bash
     node src/database/mock-data.js
     ```

### Postman Collection

- In the `/postman-collections` directory, you can find the collection to import into Postman to test the API endpoints with the main functionality of the app.

### Maildev Link

- With Maildev, you can simulate receiving confirmation emails for new registered users in the dev environment:
  - Maildev: [http://localhost:1080](http://localhost:1080)

## API/Requests documentation
### API Documentation

#### Students

1. **Register a Student**

   - **Endpoint:** `POST /api/v1/auth/email/register`
   - **Headers:** None
   - **Request Body:**
     ```json
     {
       "email": "example10@student.com",
       "password": "studentpassword123$",
       "fullName": "John Doe",
       "gender": "Male",
       "phoneNumber": "+39123456789",
       "aboutYou": "Student looking for an internship",
       "address": "Street 123, Milan, Italy",
       "university": "Politecnico di Milano",
       "personalEmail": "example@personal.com",
       "attributes": "Software Engineer, Python, NodeJs, React, JavaScript, Italian, English",
       "role": 2
     }
     ```
   - **Response:**
     ```json
     {
       "id": 1,
       "email": "example10@student.com",
       "fullName": "John Doe",
       "gender": "Male",
       "phoneNumber": "+39123456789",
       "aboutYou": "Student looking for an internship",
       "address": "Street 123, Milan, Italy",
       "university": "Politecnico di Milano",
       "personalEmail": "example@personal.com",
       "attributes": "Software Engineer, Python, NodeJs, React, JavaScript, Italian, English",
       "role": 2,
       "createdAt": "2023-06-01T00:00:00.000Z",
       "updatedAt": "2023-06-01T00:00:00.000Z"
     }
     ```

2. **Login a User**

   - **Endpoint:** `POST /api/v1/auth/email/login`
   - **Headers:** None
   - **Request Body:**
     ```json
     {
       "email": "example10@student.com",
       "password": "studentpassword123$"
     }
     ```
   - **Response:**
     ```json
     {
       "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
     }
     ```

3. **Get Logged User Details**

   - **Endpoint:** `GET /api/v1/auth/me`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Response:**
     ```json
     {
       "id": 1,
       "email": "example10@student.com",
       "fullName": "John Doe",
       "gender": "Male",
       "phoneNumber": "+39123456789",
       "aboutYou": "Student looking for an internship",
       "address": "Street 123, Milan, Italy",
       "university": "Politecnico di Milano",
       "personalEmail": "example@personal.com",
       "attributes": "Software Engineer, Python, NodeJs, React, JavaScript, Italian, English",
       "role": 2,
       "createdAt": "2023-06-01T00:00:00.000Z",
       "updatedAt": "2023-06-01T00:00:00.000Z"
     }
     ```

4. **Upload CV**

   - **Endpoint:** `POST /api/v1/files/upload`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Request Body:**
     - Form Data:
       - `file`: (file input)
   - **Response:**
     ```json
     {
       "id": "4a4e8fae-ca5a-4093-b0d2-53c33a7a0738",
       "url": "http://localhost:3000/files/4a4e8fae-ca5a-4093-b0d2-53c33a7a0738"
     }
     ```

5. **Add CV to Student**

   - **Endpoint:** `PATCH /api/v1/users/9`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Request Body:**
     ```json
     {
       "curriculum": "4a4e8fae-ca5a-4093-b0d2-53c33a7a0738"
     }
     ```
   - **Response:**
     ```json
     {
       "id": 9,
       "curriculum": "4a4e8fae-ca5a-4093-b0d2-53c33a7a0738"
     }
     ```

6. **Get Students by University**

   - **Endpoint:** `POST /api/v1/users/university`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Request Body:**
     ```json
     {
       "university": "Politecnico di Milano"
     }
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "email": "example10@student.com",
         "fullName": "John Doe",
         "university": "Politecnico di Milano"
       },
       ...
     ]
     ```

##### Companies

1. **Register a Company**

   - **Endpoint:** `POST /api/v1/auth/email/register`
   - **Headers:** None
   - **Request Body:**
     ```json
     {
       "email": "example27@company.com",
       "password": "companypassword123$",
       "fullName": "Software Systems",
       "phoneNumber": "+39123456789",
       "address": "Street 123, Milan, Italy",
       "image": "https://www.strunkmedia.com/the-essentials-of-good-quality-logo-design-for-a-new-business/bigstock-221516158/",
       "role": 3
     }
     ```
   - **Response:**
     ```json
     {
       "id": 1,
       "email": "example27@company.com",
       "fullName": "Software Systems",
       "phoneNumber": "+39123456789",
       "address": "Street 123, Milan, Italy",
       "image": "https://www.strunkmedia.com/the-essentials-of-good-quality-logo-design-for-a-new-business/bigstock-221516158/",
       "role": 3,
       "createdAt": "2023-06-01T00:00:00.000Z",
       "updatedAt": "2023-06-01T00:00:00.000Z"
     }
     ```

2. **Create an Internship**

   - **Endpoint:** `POST /api/v1/internships`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Request Body:**
     ```json
     {
       "company": {
         "id": 6
       },
       "title": "Software Engineering Intern",
       "description": "This is an example internship description.",
       "requiredSkills": "React, JavaScript, NodeJs, Django",
       "optionalSkills": "React",
       "startDate": "2023-06-01",
       "endDate": "2023-12-31",
       "duration": "6 months",
       "salary": "92,000",
       "type": "Full-time"
     }
     ```
   - **Response:**
     ```json
     {
       "id": 1,
       "company": {
         "id": 6
       },
       "title": "Software Engineering Intern",
       "description": "This is an example internship description.",
       "requiredSkills": "React, JavaScript, NodeJs, Django",
       "optionalSkills": "React",
       "startDate": "2023-06-01",
       "endDate": "2023-12-31",
       "duration": "6 months",
       "salary": "92,000",
       "type": "Full-time",
       "createdAt": "2023-06-01T00:00:00.000Z",
       "updatedAt": "2023-06-01T00:00:00.000Z"
     }
     ```

3. **Get All Internships**

   - **Endpoint:** `GET /api/v1/internships?page=1&limit=10`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "company": {
           "id": 6
         },
         "title": "Software Engineering Intern",
         "description": "This is an example internship description.",
         "requiredSkills": "React, JavaScript, NodeJs, Django",
         "optionalSkills": "React",
         "startDate": "2023-06-01",
         "endDate": "2023-12-31",
         "duration": "6 months",
         "salary": "92,000",
         "type": "Full-time",
         "createdAt": "2023-06-01T00:00:00.000Z",
         "updatedAt": "2023-06-01T00:00:00.000Z"
       },
       ...
     ]
     ```

4. **Get Applications by Company**

   - **Endpoint:** `GET /api/v1/applications/company/:companyId`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "status": "Applied",
         "student": {
           "id": 6,
           "fullName": "John Doe"
         },
         "internship": {
           "id": 3,
           "title": "Software Engineering Intern"
         },
         "motivationText": "The company aligns with my profile",
         "createdAt": "2023-06-01T00:00:00.000Z",
         "updatedAt": "2023-06-01T00:00:00.000Z"
       },
       ...
     ]
     ```

##### Universities

1. **Get Students by University**

   - **Endpoint:** `POST /api/v1/users/university`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Request Body:**
     ```json
     {
       "university": "Politecnico di Milano"
     }
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "email": "example10@student.com",
         "fullName": "John Doe",
         "university": "Politecnico di Milano"
       },
       ...
     ]
     ```

##### Feedbacks

1. **Get Feedbacks**

   - **Endpoint:** `GET /api/v1/feedbacks`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Example Request:**
     ```bash
     curl --location 'http://localhost:3000/api/v1/feedbacks' \
     --header 'Authorization: Bearer <token>'
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "user": {
           "id": 6,
           "fullName": "John Doe"
         },
         "title": "I like the app",
         "description": "Its easy to use, fast",
         "rating": 5,
         "createdAt": "2023-06-01T00:00:00.000Z",
         "updatedAt": "2023-06-01T00:00:00.000Z"
       },
       ...
     ]
     ```

##### Recommendations

1. **Get Recommendations**

   - **Endpoint:** `GET /api/v1/recommendations/generate/:userId`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Example Request:**
     ```bash
     curl --location 'http://localhost:3000/api/v1/recommendations/generate/7' \
     --header 'Authorization: Bearer <token>'
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "title": "Software Engineering Intern",
         "description": "This is an example internship description.",
         "requiredSkills": "React, JavaScript, NodeJs, Django",
         "optionalSkills": "React",
         "startDate": "2023-06-01",
         "endDate": "2023-12-31",
         "duration": "6 months",
         "salary": "92,000",
         "type": "Full-time",
         "createdAt": "2023-06-01T00:00:00.000Z",
         "updatedAt": "2023-06-01T00:00:00.000Z"
       },
       ...
     ]
     ```

2. **Get Recommendations of Optional Skills**

   - **Endpoint:** `GET /api/v1/recommendations/generate-optional/:userId`
   - **Headers:**
     ```json
     {
       "Authorization": "Bearer <token>"
     }
     ```
   - **Example Request:**
     ```bash
     curl --location 'http://localhost:3000/api/v1/recommendations/generate-optional/7' \
     --header 'Authorization: Bearer <token>'
     ```
   - **Response:**
     ```json
     [
       {
         "id": 1,
         "title": "Software Engineering Intern",
         "description": "This is an example internship description.",
         "requiredSkills": "React, JavaScript, NodeJs, Django",
         "optionalSkills": "React",
         "startDate": "2023-06-01",
         "endDate": "2023-12-31",
         "duration": "6 months",
         "salary": "92,000",
         "type": "Full-time",
         "createdAt": "2023-06-01T00:00:00.000Z",
         "updatedAt": "2023-06-01T00:00:00.000Z"
       },
       ...
     ]
     ```

#### Source Code Structure

```
src/
├── applications/
│   ├── domain/
│   │   ├── application.ts
│   │   └── application.repository.ts
│   ├── dto/
│   │   ├── create-application.dto.ts
│   │   └── update-application.dto.ts
│   ├── infrastructure/
│   │   ├── persistence/
│   │   │   ├── application.repository.ts
│   │   │   └── relational/
│   │   │       ├── entities/
│   │   │       │   └── application.entity.ts
│   │   │       └── repositories/
│   │   │           └── application.repository.ts
│   │   └── mappers/
│   │       └── application.mapper.ts
│   ├── applications.controller.ts
│   ├── applications.module.ts
│   └── applications.service.ts
├── users/
│   ├── domain/
│   │   ├── user.ts
│   │   └── user.repository.ts
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── infrastructure/
│   │   ├── persistence/
│   │   │   ├── user.repository.ts
│   │   │   └── relational/
│   │   │       ├── entities/
│   │   │       │   └── user.entity.ts
│   │   │       └── repositories/
│   │   │           └── user.repository.ts
│   │   └── mappers/
│   │       └── user.mapper.ts
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── internships/
│   ├── domain/
│   │   ├── internship.ts
│   │   └── internship.repository.ts
│   ├── dto/
│   │   ├── create-internship.dto.ts
│   │   └── update-internship.dto.ts
│   ├── infrastructure/
│   │   ├── persistence/
│   │   │   ├── internship.repository.ts
│   │   │   └── relational/
│   │   │       ├── entities/
│   │   │       │   └── internship.entity.ts
│   │   │       └── repositories/
│   │   │           └── internship.repository.ts
│   │   └── mappers/
│   │       └── internship.mapper.ts
│   ├── internships.controller.ts
│   ├── internships.module.ts
│   └── internships.service.ts
└── main.ts
```

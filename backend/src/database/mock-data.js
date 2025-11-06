const http = require('http');

const students = [
    {
        email: "alice.smith2@student.com",
        password: "AlicePass123$",
        fullName: "Alice Smith",
        gender: "Female",
        phoneNumber: "+39123456780",
        aboutYou: "Computer Science student eager to learn.",
        address: "Via Roma 1, Milan, Italy",
        university: "Politecnico di Milano",
        personalEmail: "alice.smith@personal.com",
        attributes: "Software Engineer, Java, React, JavaScript, Italian, English",
        cv: "https://www.cv.com/alice",
        role: 2
    },
    {
        email: "bob.johnson2@student.com",
        password: "BobPass123$",
        fullName: "Bob Johnson",
        gender: "Male",
        phoneNumber: "+39123456781",
        aboutYou: "Engineering student looking for internship opportunities.",
        address: "Via Milano 2, Milan, Italy",
        university: "Politecnico di Milano",
        personalEmail: "bob.johnson@personal.com",
        attributes: "Software Engineer, Java, React, Italian, English",
        cv: "https://www.cv.com/bob",
        role: 2
    },
    {
        email: "carol.williams2@student.com",
        password: "CarolPass123$",
        fullName: "Carol Williams",
        gender: "Female",
        phoneNumber: "+39123456782",
        aboutYou: "Data Science student passionate about analytics.",
        address: "Via Torino 3, Milan, Italy",
        university: "Politecnico di Milano",
        personalEmail: "carol.williams@personal.com",
        attributes: "Software Engineer, React, JavaScript, Italian, English",
        cv: "https://www.cv.com/carol",
        role: 2
    },
    {
        email: "dave.brown2@student.com",
        password: "DavePass123$",
        fullName: "Dave Brown",
        gender: "Male",
        phoneNumber: "+39123456783",
        aboutYou: "IT student seeking hands-on experience.",
        address: "Via Venezia 4, Milan, Italy",
        university: "Politecnico di Milano",
        personalEmail: "dave.brown@personal.com",
        attributes: "Software Engineer, Java, React, JavaScript, English",
        cv: "https://www.cv.com/dave",
        role: 2
    },
    {
        email: "eve.davis2@student.com",
        password: "EvePass123$",
        fullName: "Eve Davis",
        gender: "Female",
        phoneNumber: "+39123456784",
        aboutYou: "Business student interested in technology integration.",
        address: "Via Napoli 5, Milan, Italy",
        university: "Politecnico di Milano",
        personalEmail: "eve.davis@personal.com",
        attributes: "Software Engineer, React, JavaScript, English",
        cv: "https://www.cv.com/eve",
        role: 2
    }
];

const companies = [
    {
        email: "techcorp2@company.com",
        password: "TechCorp123$",
        fullName: "TechCorp Solutions",
        phoneNumber: "+39123456785",
        address: "Tech Street 10, Milan, Italy",
        image: "https://www.techcorp.com/logo.png",
        role: 3
    },
    {
        email: "innovatech2@company.com",
        password: "Innovatech123$",
        fullName: "Innovatech Ltd.",
        phoneNumber: "+39123456786",
        address: "Innovation Road 20, Milan, Italy",
        image: "https://www.innovatech.com/logo.png",
        role: 3
    },
    {
        email: "softwaresys2@company.com",
        password: "SoftSys123$",
        fullName: "Software Systems",
        phoneNumber: "+39123456787",
        address: "Software Avenue 30, Milan, Italy",
        image: "https://www.softwaresys.com/logo.png",
        role: 3
    },
    {
        email: "datasolutions2@company.com",
        password: "DataSol123$",
        fullName: "Data Solutions Inc.",
        phoneNumber: "+39123456788",
        address: "Data Blvd 40, Milan, Italy",
        image: "https://www.datasolutions.com/logo.png",
        role: 3
    },
    {
        email: "cybersecure2@company.com",
        password: "CyberSec123$",
        fullName: "CyberSecure LLC",
        phoneNumber: "+39123456789",
        address: "Cyber Street 50, Milan, Italy",
        image: "https://www.cybersecure.com/logo.png",
        role: 3
    }
];

const universities = [
    {
        email: "polimi@university.com",
        password: "Polimi123$",
        fullName: "Politecnico di Milano",
        phoneNumber: "+39123456790",
        address: "University Lane 1, Milan, Italy",
        image: "https://www.polimi.it/logo.png",
        role: 4
    },
    {
        email: "unimi@university.com",
        password: "UniMi123$",
        fullName: "University of Milan",
        phoneNumber: "+39123456791",
        address: "University Lane 2, Milan, Italy",
        image: "https://www.unimi.it/logo.png",
        role: 4
    },
    {
        email: "bocconi@university.com",
        password: "Bocconi123$",
        fullName: "Bocconi University",
        phoneNumber: "+39123456792",
        address: "University Lane 3, Milan, Italy",
        image: "https://www.bocconi.it/logo.png",
        role: 4
    },
    {
        email: "vitaes@university.com",
        password: "Vitaes123$",
        fullName: "Vita-Salute San Raffaele University",
        phoneNumber: "+39123456793",
        address: "University Lane 4, Milan, Italy",
        image: "https://www.unisr.it/logo.png",
        role: 4
    },
    {
        email: "cattolica@university.com",
        password: "Cattolica123$",
        fullName: "Catholic University of the Sacred Heart",
        phoneNumber: "+39123456794",
        address: "University Lane 5, Milan, Italy",
        image: "https://www.unicatt.it/logo.png",
        role: 4
    }
];

const registerEntity = (entity) => {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(entity);

        const options = {
            hostname: 'localhost',
            port: 3000,
            path: '/api/v1/auth/email/register',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data)
            }
        };

        const req = http.request(options, (res) => {
            let responseBody = '';
            res.on('data', (chunk) => {
                responseBody += chunk;
            });
            res.on('end', () => {
                console.log(`Registered: ${entity.fullName} - Status: ${res.statusCode}`);
                resolve();
            });
        });

        req.on('error', (error) => {
            console.error(`Error registering ${entity.fullName}:`, error.message);
            reject(error);
        });

        req.write(data);
        req.end();
    });
};

const registerStudents = () => {
    return Promise.all(students.map(registerEntity));
};

const registerCompanies = () => {
    return Promise.all(companies.map(registerEntity));
};

const registerUniversities = () => {
    return Promise.all(universities.map(registerEntity));
};

const registerAll = async () => {
    try {
        await registerStudents();
        await registerCompanies();
        await registerUniversities();
        console.log('All entities registered successfully.');
        await createInternships();
        await createApplications();
    } catch (error) {
        console.error('Error during registration:', error.message);
    }
};

// Helper function to perform POST requests
const postRequest = (path, data) => {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);

        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = http.request(options, (res) => {
            let responseBody = '';
            res.on('data', (chunk) => {
                responseBody += chunk;
            });
            res.on('end', () => {
                try {
                    const parsedData = JSON.parse(responseBody);
                    resolve(parsedData);
                } catch (e) {
                    resolve({});
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.write(postData);
        req.end();
    });
};

const loginCompany = async (company) => {
    const loginData = {
        email: company.email,
        password: company.password
    };

    try {
        const response = await postRequest('/api/v1/auth/email/login', loginData);
        if (response.user && response.user.id) {
            console.log(`Logged in: ${company.fullName} - User ID: ${response.user.id}`);
            return response.user.id;
        } else {
            throw new Error(`Invalid login response for ${company.fullName}`);
        }
    } catch (error) {
        console.error(`Error logging in ${company.fullName}:`, error.message);
        return null;
    }
};

const createInternship = async (companyId) => {
    const internshipData = {
        company: {
            id: companyId
        },
        title: "Software Engineering Intern",
        description: "This is an example internship description.",
        requiredSkills: "Software Engineer, Java, React, JavaScript, Italian, English",
        optionalSkills: "React",
        startDate: "2023-06-01",
        endDate: "2023-12-31",
        duration: "6 months",
        salary: "92,000",
        type: "Full-time"
    };

    try {
        const response = await postRequest('/api/v1/internships', internshipData);
        console.log(`Internship created for Company ID ${companyId} - Status: Success`);
        return response.id;
    } catch (error) {
        console.error(`Error creating internship for Company ID ${companyId}:`, error.message);
        return null;
    }
};

const createInternships = async () => {
    const internshipIds = [];
    for (const company of companies) {
        const companyId = await loginCompany(company);
        if (companyId) {
            const internshipId = await createInternship(companyId);
            if (internshipId) {
                internshipIds.push(internshipId);
            }
        }
    }
    return internshipIds;
};

const loginStudent = async (student) => {
    const loginData = {
        email: student.email,
        password: student.password
    };

    try {
        const response = await postRequest('/api/v1/auth/email/login', loginData);
        if (response.user && response.user.id) {
            console.log(`Logged in: ${student.fullName} - User ID: ${response.user.id}`);
            return response.user.id;
        } else {
            throw new Error(`Invalid login response for ${student.fullName}`);
        }
    } catch (error) {
        console.error(`Error logging in ${student.fullName}:`, error.message);
        return null;
    }
};

const createApplication = async (studentId, internshipId) => {
    const applicationData = {
        motivationText: "The company aligns with my profile",
        status: "Applied",
        internship: {
            id: internshipId
        },
        student: {
            id: studentId
        }
    };

    try {
        const response = await postRequest('/api/v1/applications', applicationData);
        console.log(`Application created for Student ID ${studentId} to Internship ID ${internshipId} - Status: Success`);
        return response.id;
    } catch (error) {
        console.error(`Error creating application for Student ID ${studentId} to Internship ID ${internshipId}:`, error.message);
        return null;
    }
};

const createComplaint = async (applicationId) => {
    const complaintData = {
        title: "Complaint 1",
        description: "There was a problem with the internship.",
        application: {
            id: applicationId
        }
    };

    try {
        const response = await postRequest('/api/v1/complaints', complaintData);
        console.log(`Complaint created for Application ID ${applicationId} - Status: Success`);
    } catch (error) {
        console.error(`Error creating complaint for Application ID ${applicationId}:`, error.message);
    }
};

const createQuestionnaire = async (applicationId) => {
    const questionnaireData = {
        application: {
            id: applicationId
        },
        name: "Technical test",
        link: "https://www.codility.com/",
        passed: false
    };

    try {
        const response = await postRequest('/api/v1/questionnaires', questionnaireData);
        console.log(`Questionnaire created for Application ID ${applicationId} - Status: Success`);
    } catch (error) {
        console.error(`Error creating questionnaire for Application ID ${applicationId}:`, error.message);
    }
};

const createInterview = async (applicationId) => {
    const interviewData = {
        application: {
            id: applicationId
        },
        title: "Hiring Manager interview",
        link: "https://www.zoom.com/",
        location: "Remote",
        passed: false
    };

    try {
        const response = await postRequest('/api/v1/interviews', interviewData);
        console.log(`Interview created for Application ID ${applicationId} - Status: Success`);
    } catch (error) {
        console.error(`Error creating interview for Application ID ${applicationId}:`, error.message);
    }
};

const createApplications = async () => {
    const internshipIds = await createInternships();
    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const studentId = await loginStudent(student);
        if (studentId && internshipIds[i]) {
            const applicationId = await createApplication(studentId, internshipIds[i]);
            if (applicationId) {
                await createComplaint(applicationId);
                await createQuestionnaire(applicationId);
                await createInterview(applicationId);
            }
        }
    }
};

registerAll();
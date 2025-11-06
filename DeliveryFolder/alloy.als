open util / boolean

// User signature 
abstract sig User {
} 

sig City {}

// Student Signature
sig Student extends User {
    location: one City,  // Location of the student
    skills: some Skill,     // Skills of the student
    university : one University // University to which the student belongs
} 

// Company Signature
sig Company extends User {
    location: one City // Location of the company
} 

// University Signature
sig University extends User {}

// Internship signature 
sig Internship {
    company: one Company,     // The company offering the internship
    skills: some Skill,        // Skills required for the internship
    requiredInterview: one Bool, // Whether an interview is required for the internship
    salary: one Int,          // The salary for the internship
    questionnaire: lone Questionnaire // An optional questionnaire for the internship
} {
// Salary must not be negative
salary >= 0
}

// Skill signature 
sig Skill {} {
// Constraint that skill must belong to either student or internship skill
    all s: Skill |
        (some st: Student | s in st.skills) or
        (some i: Internship | s in i.skills)
}
 
// Questionnaire signature
sig Questionnaire {
    internship: one Internship, // belongs to which internship 
    requiredCorrectedAnswer: one Int, // The number of required correct answers
    questions: some Question         // A set of questions in the questionnaire
} {
// Questionnaire correct answer threshold more than 1, and the threshold must be lower than the total
requiredCorrectedAnswer > 0 and requiredCorrectedAnswer <= #questions}

// Question signature
sig Question {} {
// Constraint question to be in a Questionnaire
     all q: Question | 
	one qn: Questionnaire | q in qn.questions 	
} 

// Application signature
sig Application {
    student: one Student,             // The student applying for the internship
    internship: one Internship,       // The internship being applied for
    status: one Status,               // The status of the application
    questionnaireAnswer: lone QuestionnaireAnswer,  // The questionnaire answers (if any)
    interview: lone Interview // The interview (if any)
} 

// Recommendation signature that matches student and internship
sig Recommendation {
    student: one Student,
    internship: one Internship
}

// QuestionnaireAnswer that stores answers and pass/fail information
sig QuestionnaireAnswer {
    application: one Application, // Belong to which application
    answers: some Answer,   // The set of answers given to the questionnaire's questions
    pass: one Bool,        // Whether the questionnaire is passed or failed
    correctedAnswer: one Int, // Number of correct answers
    questionnaire: one Questionnaire // For which questionnaire
} {
// Constraint that Questionnaire answer must belong to an application
    (all q: QuestionnaireAnswer | 
        one a: Application | a.questionnaireAnswer = q)
    and #answers > correctedAnswer
}

// Answer signature
sig Answer {
    questionnaireAnswer: one QuestionnaireAnswer, // Belong to which Questionnaire Answer
    question: one Question // The question being answered
} 
// Interview result with pass/fail information
sig Interview {
    application: one Application, // Belong to which application
    passResult: lone Bool // Whether the interview was passed or failed
}  {
// Constraint that the interview must belong to an application
    all i: Interview | 
        one a: Application | a.interview = i
}

// Abstract Complaint signature
abstract sig Complaint {
    application: one Application, // The application that the complaint is about
    discussionRoom: one DiscussionRoom // Each complaint must have a room to discuss between 3 parties
} 

// Signature extends from Complaint: StudentComplaint and CompanyComplaint
sig StudentComplaint extends Complaint {} 
{
// Constraint that every application must have one student complaint
    all a1, a2 : StudentComplaint |
	a1 != a2 implies a1.application != a2.application
}

sig CompanyComplaint extends Complaint {} {
// Constraint that every application must have one student complaint
    all a1, a2 : CompanyComplaint |
	a1 != a2 implies a1.application != a2.application
}

// DiscussionRoom signature that has one student, company, university, and a set of messages
sig DiscussionRoom {
    complaint: one Complaint, // Belong to which complaint
    student: one Student,         // The student involved in the discussion room
    company: one Company,         // The company involved in the discussion room
    university: one University,   // The university involved in the discussion room
} 

// Message signature
sig Message {
    discussionRoom: one DiscussionRoom, // Belong to which room
    sender: one User     // The sender of the message
}

// Enum for application statuses
enum Status {
    Pending, Accepted, Rejected, InProgress, Qualified
} 

-------------------------------Fact Section----------------------------
// Fact enforces that complaint has different room for discussion and vice versa
fact UniqueComplaintInDiscussionRoom {
    (all dr1, dr2: DiscussionRoom |
        dr1 != dr2 implies dr1.complaint != dr2.complaint)
	and 
     (all c1, c2: Complaint |
        c1 != c2 implies c1.discussionRoom != c2.discussionRoom)
}

// Fact enforces Answers from one QuestionnaireAnswer must for different question (and constraint #answers < #questions)
fact AnswerFromQuestionnaireForDifferentQuestion {
    all qa: QuestionnaireAnswer |
        all a1, a2: qa.answers | 
            a1 != a2 implies a1.question != a2.question
}

// Fact enforces a student can apply to an internship only once
fact StudentNotApplyOneApplicationTwice {
    all a1, a2: Application |
        a1 != a2 and a1.internship = a2.internship implies a1.student != a2.student
}

// Fact enforces that a student can only have one application in progress at a time
fact ApplicationStatusInProgress {
    all a: Application |
        a.status = InProgress implies 
        lone b: Application | b.student = a.student and b.status = InProgress
}	

// Fact enforces the student's location matches the internship's location and that the student's skills are a subset of the internship's required skills
fact RecommendationConstraints {
    all r: Recommendation |
        r.student.location = r.internship.company.location and
        r.internship.skills in r.student.skills
}

// Fact that a complaint is valid only if the application status is "InProgress"
fact ComplaintIsValidOnlyInProgressApplication {
    all c: Complaint | c.application.status = InProgress
}

// Fact enforces that if the questionnaire answer fails, the application status is set to "Rejected"
fact QuestionnaireAnswerFailsApplicationRejected {
    all a: Application | 
        (a.questionnaireAnswer.pass.isFalse implies a.status = Rejected)
}

// Fact enforces that if the number of correct answers is below the required corrected answer, the questionnaire is marked as failed
fact CorrectedAnswerBelowRequired {
    all qa: QuestionnaireAnswer | 
        qa.correctedAnswer < qa.questionnaire.requiredCorrectedAnswer implies qa.pass.isFalse else qa.pass.isTrue
}

// Fact enforces that if an interview fails, the application status is set to "Rejected"
fact InterviewFailedChangesApplicationToRejected {
    all a: Application | 
        (a.interview.passResult.isFalse) implies a.status = Rejected
}

// Fact enforces that if the application goes through the questionnaire and interview the Status changes to Qualified
fact IfInterviewAndQuestionnairePassSetApplicationStatusToQualified {
   all a: Application |
        (a.internship.requiredInterview.isTrue and a.internship.questionnaire != none and
         a.interview.passResult.isTrue and a.questionnaireAnswer.pass.isTrue) implies a.status = Qualified 
}

-------------------------------Assert Section----------------------------
// Assert that the application is rejected if either the interview or the questionnaire fails
assert InterviewOrQuestionnaireFailsRejectApplication {
    all a: Application |
        (a.interview.passResult.isFalse or a.questionnaireAnswer.pass.isFalse) implies a.status = Rejected
}

assert CheckQuestionnaireAnswerResultBasedOnCorrectedAnswer {
    all qa: QuestionnaireAnswer | 
        qa.correctedAnswer < qa.questionnaire.requiredCorrectedAnswer implies qa.pass.isFalse else qa.pass.isTrue
}

// Assert for application status to transition to "Qualified" based on the required interview/questionnaire is passed
assert ApplicationStatusQualified {
    all a: Application |
        (a.internship.requiredInterview.isTrue and a.internship.questionnaire != none and
         a.interview.passResult.isTrue and a.questionnaireAnswer.pass.isTrue) implies a.status = Qualified 
        or
        (a.internship.requiredInterview.isTrue and a.internship.questionnaire = none and
         a.interview.passResult.isTrue) implies a.status = Qualified
        or
        (a.internship.requiredInterview.isFalse and a.internship.questionnaire != none and
         a.interview.passResult.isTrue and a.questionnaireAnswer.pass.isTrue) implies a.status = Qualified
}

// If the Interview is required but no Interview found, the application status is either "Pending" or "Rejected" 
assert InterviewRequiredStatusCheck {
    all a: Application | 
        a.internship.requiredInterview.isTrue and no a.interview implies 
        a.status in Pending + Rejected
}

// Check that if a questionnaire answer is missing when a questionnaire exists, the application status is either "Pending" or "Rejected"
assert QuestionnaireAnswerStatusCheck {
    all a: Application | 
        one a.internship.questionnaire and no a.questionnaireAnswer implies 
        a.status in Pending + Rejected
}

// Check that the recommendation follows the matching logic
assert NoInvalidRecommendation {
    no r: Recommendation |
        r.student.location != r.internship.company.location or
        r.internship.skills not in r.student.skills 
}

-------------------------------Predicate Section----------------------------
// Predicate to find internships based on criteria
pred searchInternshipByCriteria(s: Student, city: City, skillSet: set Skill, result: some Internship) {
    result = {i: Internship |
        i.company.location = city and           // Company location matches the given city
        skillSet in i.skills and               // Required skills match the given skill set
        i.salary > 0                           // Paid Internship
    }
}

// Predicate to find students from a specific university
pred findStudentsFromUniversity(u: University, result: some Student) {
    result = {s: Student | s.university = u}
}

// Predicate to find applications in progress of students from a specific university
pred findInProgressApplicationsFromUniversity(u: University, result: some Application) {
    result = {a: Application |
        a.student.university = u and       
        a.status = InProgress              
    }
}

// Predicate to find applications of a specific internship
pred findApplicationsOfInternship(i: Internship, result: some Application) {
    result = {a: Application |
        a.internship = i                    
    }
}

// Predicate to find discussion rooms of a specific university
pred findDiscussionRoomsOfUniversity(u: University, result: some DiscussionRoom) {
    result = {dr: DiscussionRoom | dr.university = u}
}

// Predicate to find complaints of applications of students from a specific university
pred findComplaintsOfApplicationsFromUniversity(u: University, result: some Complaint) {
    result = {c: Complaint |
        c.application.student.university = u 
    }
}

run {some Recommendation and some Answer and some Message} for 6 but 2 University, 2 Company, 3 Internship  

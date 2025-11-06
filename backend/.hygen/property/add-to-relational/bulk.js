const { execSync } = require('child_process');

const properties = [
   { name: 'Application', property: 'name', kind: 'primitive', type: 'string', isAddToDto: true, isOptional: false, isNullable: false },
  { name: 'Questionnaire', property: 'link', kind: 'primitive', type: 'string', isAddToDto: true, isOptional: false, isNullable: false },
  { name: 'Application', property: 'questionnaires', kind: 'reference', type: 'Questionnaire', referenceType: 'oneToMany', propertyInReference: 'application', isAddToDto: true, isOptional: false, isNullable: false },
  { name: 'Application', property: 'student', kind: 'reference', type: 'Student', referenceType: 'manyToOne', isAddToDto: true, isOptional: false, isNullable: false },
  { name: 'Student', property: 'applications', kind: 'reference', type: 'Application', referenceType: 'oneToMany', propertyInReference: 'student', isAddToDto: true, isOptional: false, isNullable: false },
];

properties.forEach(({ name, property, kind, type, referenceType, propertyInReference, isAddToDto, isOptional, isNullable }) => {
  const command = `npm run add:property:to-relational -- --name ${name} --property ${property} --kind ${kind} --type ${type} --referenceType ${referenceType} --propertyInReference ${propertyInReference} --isAddToDto ${isAddToDto} --isOptional ${isOptional} --isNullable ${isNullable}`;
  console.log(`Running command: ${command}`);
  execSync(command, { stdio: 'inherit' });
});
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  const students = [
    {
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      phoneNumber: '1234567890',
      course: 'Computer Science',
      semester: 3,
    },
    {
      fullName: 'Jane Smith',
      email: 'jane.smith@example.com',
      phoneNumber: '0987654321',
      course: 'Business Administration',
      semester: 1,
    },
    {
      fullName: 'Alice Johnson',
      email: 'alice.johnson@example.com',
      phoneNumber: '5551234567',
      course: 'Engineering',
      semester: 5,
    },
    {
      fullName: 'Bob Brown',
      email: 'bob.brown@example.com',
      phoneNumber: '4449876543',
      course: 'Arts',
      semester: 2,
    },
    {
      fullName: 'Charlie Davis',
      email: 'charlie.davis@example.com',
      phoneNumber: '3335557777',
      course: 'Computer Science',
      semester: 8,
    }
  ];

  for (const s of students) {
    const student = await prisma.student.upsert({
      where: { email: s.email },
      update: {},
      create: s,
    });
    console.log(`Created student with id: ${student.id}`);
  }
  
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

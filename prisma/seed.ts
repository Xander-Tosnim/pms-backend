import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "src/generated/prisma/client";
import * as bcrypt from 'bcrypt';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const users = [
    // Marvel
    { name: 'Tony Stark', email: 'tony@marvel.com', password: 'iamtonyofmarvel', phone: '+11111111111' },
    { name: 'Steve Rogers', email: 'steve@marvel.com', password: 'iamsteveofmarvel', phone: '+12222222222' },
    { name: 'Natasha Romanoff', email: 'natasha@marvel.com', password: 'iamnatashaofmarvel', phone: '+13333333333' },
    { name: 'Thor Odinson', email: 'thor@marvel.com', password: 'iamthorofmarvel', phone: '+14444444444' },
    { name: 'Thanos', email: 'thanos@marvel.com', password: 'iamthanosofmarvel', phone: '+15555555555' },
    // DC
    { name: 'Bruce Wayne', email: 'bruce@dc.com', password: 'iambruceofdc', phone: '+16666666666' },
    { name: 'Clark Kent', email: 'clark@dc.com', password: 'iamclarkofdc', phone: '+17777777777' },
    { name: 'Diana Prince', email: 'diana@dc.com', password: 'iamdianaofdC', phone: '+18888888888' },
    { name: 'Barry Allen', email: 'barry@dc.com', password: 'iambarryofdc', phone: '+19999999999' },
    { name: 'Lex Luthor', email: 'lex@dc.com', password: 'iamlexofdc', phone: '+10000000000' },
];


async function main() {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await prisma.property_members.deleteMany();
    await prisma.properties.deleteMany();
    await prisma.users.deleteMany();

    console.log('🗑️  Cleared existing data');

    // Create users
    const createdUsers = await Promise.all(
        users.map(async (u) => {
            const hashedPassword = await bcrypt.hash(u.password, 10);
            return prisma.users.create({
                data: {
                    name: u.name,
                    email: u.email,
                    password: hashedPassword,
                    phone: u.phone,
                },
            });
        })
    );

    console.log(`✅ Created ${createdUsers.length} users`);

    console.log('\n🦸 Seed complete! Here are your users:\n');
    createdUsers.forEach((u) => {
        const original = users.find((x) => x.email === u.email)!;
        console.log(`  ${u.name.padEnd(20)} ${u.email.padEnd(28)} password: ${original.password}`);
    });
}


main()
    .then(async () => {
        await prisma.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        await pool.end();
        process.exit(1);
    });
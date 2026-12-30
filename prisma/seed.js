"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const pg_1 = require("pg");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../src/generated/prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg_1.Pool({ connectionString });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
const users = [
    { name: 'Tony Stark', email: 'tony@marvel.com', password: 'iamtonyofmarvel', phone: '+11111111111' },
    { name: 'Steve Rogers', email: 'steve@marvel.com', password: 'iamsteveofmarvel', phone: '+12222222222' },
    { name: 'Natasha Romanoff', email: 'natasha@marvel.com', password: 'iamnatashaofmarvel', phone: '+13333333333' },
    { name: 'Thor Odinson', email: 'thor@marvel.com', password: 'iamthorofmarvel', phone: '+14444444444' },
    { name: 'Thanos', email: 'thanos@marvel.com', password: 'iamthanosofmarvel', phone: '+15555555555' },
    { name: 'Bruce Wayne', email: 'bruce@dc.com', password: 'iambruceofdc', phone: '+16666666666' },
    { name: 'Clark Kent', email: 'clark@dc.com', password: 'iamclarkofdc', phone: '+17777777777' },
    { name: 'Diana Prince', email: 'diana@dc.com', password: 'iamdianaofdC', phone: '+18888888888' },
    { name: 'Barry Allen', email: 'barry@dc.com', password: 'iambarryofdc', phone: '+19999999999' },
    { name: 'Lex Luthor', email: 'lex@dc.com', password: 'iamlexofdc', phone: '+10000000000' },
];
async function main() {
    console.log('🌱 Seeding database...');
    await prisma.property_members.deleteMany();
    await prisma.properties.deleteMany();
    await prisma.users.deleteMany();
    console.log('🗑️  Cleared existing data');
    const createdUsers = await Promise.all(users.map(async (u) => {
        const hashedPassword = await bcrypt.hash(u.password, 10);
        return prisma.users.create({
            data: {
                name: u.name,
                email: u.email,
                password: hashedPassword,
                phone: u.phone,
            },
        });
    }));
    console.log(`✅ Created ${createdUsers.length} users`);
    console.log('\n🦸 Seed complete! Here are your users:\n');
    createdUsers.forEach((u) => {
        const original = users.find((x) => x.email === u.email);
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
//# sourceMappingURL=seed.js.map
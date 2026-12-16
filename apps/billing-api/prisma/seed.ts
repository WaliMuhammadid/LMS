import crypto from 'node:crypto';
import { PrismaClient } from '../src/generated/billing-client';

const prisma = new PrismaClient();

function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to run billing-api seed in production (NODE_ENV=production).');
  }

  const superAdminEmail = process.env.SEED_SUPERADMIN_EMAIL?.trim().toLowerCase();
  const superAdminPassword = process.env.SEED_SUPERADMIN_PASSWORD;
  if (!superAdminEmail || !superAdminPassword) {
    throw new Error(
      'SEED_SUPERADMIN_EMAIL and SEED_SUPERADMIN_PASSWORD environment variables are required to seed the initial Super-Admin.',
    );
  }
  if (superAdminPassword.length < 12) {
    throw new Error('SEED_SUPERADMIN_PASSWORD must be at least 12 characters long.');
  }

  const plans = [
    {
      code: 'STARTER',
      name: 'Starter',
      nameUr: 'اسٹارٹر',
      description: 'For growing schools digitizing core academic operations.',
      descriptionUr: 'بنیادی تعلیمی انتظام کے لیے بہترین پلان۔',
      monthlyPricePaisa: 1200000,
      annualPricePaisa: 12240000,
      maxStudents: 300,
      maxTeachers: 25,
      maxStorageBytes: BigInt(5_000_000_000),
      trialDays: 14,
      enabledModules: [],
      isRecommended: false,
      isCustomPricing: false,
      sortOrder: 1,
    },
    {
      code: 'GROWTH',
      name: 'Growth',
      nameUr: 'گروتھ',
      description: 'For established campuses needing library & higher capacity.',
      descriptionUr: 'لائبریری اور زیادہ طلبہ کی گنجائش والے اداروں کے لیے۔',
      monthlyPricePaisa: 2400000,
      annualPricePaisa: 24480000,
      maxStudents: 1000,
      maxTeachers: 80,
      maxStorageBytes: BigInt(25_000_000_000),
      trialDays: 14,
      enabledModules: ['LIBRARY'],
      isRecommended: true,
      isCustomPricing: false,
      sortOrder: 2,
    },
    {
      code: 'CAMPUS_PRO',
      name: 'Campus Pro',
      nameUr: 'کیمپس پرو',
      description: 'Complete campus suite with transport and hostel management.',
      descriptionUr: 'ٹرانسپورٹ اور ہاسٹل سمیت مکمل کیمپس حل۔',
      monthlyPricePaisa: 4500000,
      annualPricePaisa: 45900000,
      maxStudents: 2500,
      maxTeachers: 200,
      maxStorageBytes: BigInt(75_000_000_000),
      trialDays: 14,
      enabledModules: ['LIBRARY', 'TRANSPORT', 'HOSTEL'],
      isRecommended: false,
      isCustomPricing: false,
      sortOrder: 3,
    },
    {
      code: 'ENTERPRISE',
      name: 'Enterprise',
      nameUr: 'انٹرپرائز',
      description: 'Tailored for multi-campus networks and large colleges.',
      descriptionUr: 'بڑے کالجوں اور ملٹی کیمپس نیٹ ورکس کے لیے۔',
      monthlyPricePaisa: 0,
      annualPricePaisa: 0,
      maxStudents: 25000,
      maxTeachers: 2000,
      maxStorageBytes: BigInt(500_000_000_000),
      trialDays: 14,
      enabledModules: ['LIBRARY', 'TRANSPORT', 'HOSTEL', 'LIVE_CLASSES_ZOOM', 'WHATSAPP', 'SSO'],
      isRecommended: false,
      isCustomPricing: true,
      sortOrder: 4,
    },
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { code: plan.code },
      update: plan,
      create: plan,
    });
  }

  await prisma.platformSetting.upsert({
    where: { key: 'BANK_CHALLAN_DETAILS' },
    update: {
      valueJson: {
        bankName: 'Meezan Bank Ltd.',
        accountTitle: 'IlmCloud Technologies (Pvt) Ltd',
        iban: 'PK36MEZN0002140105928371',
        branchCode: '0214',
      },
    },
    create: {
      key: 'BANK_CHALLAN_DETAILS',
      valueJson: {
        bankName: 'Meezan Bank Ltd.',
        accountTitle: 'IlmCloud Technologies (Pvt) Ltd',
        iban: 'PK36MEZN0002140105928371',
        branchCode: '0214',
      },
    },
  });

  await prisma.superAdminUser.upsert({
    where: { email: superAdminEmail },
    update: {},
    create: {
      email: superAdminEmail,
      fullName: 'Initial Super Admin',
      passwordHash: hashAdminPassword(superAdminPassword),
      totpSecret: null,
      totpEnabled: false,
      mustChangePassword: true,
      isActive: true,
    },
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

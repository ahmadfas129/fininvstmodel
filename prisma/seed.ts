import bcrypt from "bcrypt";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@fininvstmodel.com";
  const adminPassword = "@Abc123456";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Admin",
      passwordHash,
      role: Role.ADMIN,
      verified: true,
    },
    create: {
      name: "Admin",
      email: adminEmail,
      passwordHash,
      role: Role.ADMIN,
      verified: true,
    },
  });

  const languages = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "es", name: "Spanish", nativeName: "Español" },
    { code: "fr", name: "French", nativeName: "Français" },
    { code: "de", name: "German", nativeName: "Deutsch" },
    { code: "ar", name: "Arabic", nativeName: "العربية" },
    { code: "zh", name: "Chinese", nativeName: "中文" },
    { code: "ja", name: "Japanese", nativeName: "日本語" },
    { code: "ko", name: "Korean", nativeName: "한국어" },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
    { code: "ur", name: "Urdu", nativeName: "اردو" },
    { code: "pt", name: "Portuguese", nativeName: "Português" },
    { code: "ru", name: "Russian", nativeName: "Русский" },
    { code: "it", name: "Italian", nativeName: "Italiano" },
    { code: "tr", name: "Turkish", nativeName: "Türkçe" },
    { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia" },
    { code: "th", name: "Thai", nativeName: "ไทย" },
    { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt" },
    { code: "bn", name: "Bengali", nativeName: "বাংলা" },
    { code: "fa", name: "Persian", nativeName: "فارسی" },
    { code: "ms", name: "Malay", nativeName: "Bahasa Melayu" },
  ];

  for (const lang of languages) {
    await prisma.language.upsert({
      where: { code: lang.code },
      update: {
        name: lang.name,
        nativeName: lang.nativeName,
        enabled: true,
      },
      create: {
        code: lang.code,
        name: lang.name,
        nativeName: lang.nativeName,
        enabled: true,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

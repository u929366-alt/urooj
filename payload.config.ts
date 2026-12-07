import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Users } from "./src/collections/Users.ts";
import { Media } from "./src/collections/Media.ts";
import { Categories } from "./src/collections/Categories.ts";
import { Courses } from "./src/collections/Courses.ts";
import { Modules } from "./src/collections/Modules.ts";
import { Lessons } from "./src/collections/Lessons.ts";
import { Enrollments } from "./src/collections/Enrollments.ts";
import { LessonProgress } from "./src/collections/LessonProgress.ts";
import { Quizzes } from "./src/collections/Quizzes.ts";
import { QuizAttempts } from "./src/collections/QuizAttempts.ts";
import { Assignments } from "./src/collections/Assignments.ts";
import { Submissions } from "./src/collections/Submissions.ts";
import { SubmissionFiles } from "./src/collections/SubmissionFiles.ts";
import { Discussions, DiscussionReplies } from "./src/collections/Discussions.ts";
import { Certificates } from "./src/collections/Certificates.ts";
import { ensureLiveTables } from "./src/lib/lms/liveSchema.ts";
import { seedFirstWorkshop } from "./src/lib/lms/workshopSeed.ts";
import { LiveSessions } from "./src/collections/LiveSessions.ts";
import { Workshops } from "./src/collections/Workshops.ts";
import { WorkshopRegistrations } from "./src/collections/WorkshopRegistrations.ts";
import { PaymentReceipts } from "./src/collections/PaymentReceipts.ts";
import { WorkshopCertificates } from "./src/collections/WorkshopCertificates.ts";
import { EmailLog } from "./src/collections/EmailLog.ts";
import { LiveAttendance } from "./src/collections/LiveAttendance.ts";
import { Payments } from "./src/collections/Payments.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/**
 * Database adapter, chosen from DATABASE_URI.
 *
 * SQLite is the default because the site runs on shared cPanel hosting, which
 * generally offers MySQL and no PostgreSQL. SQLite needs no database server at
 * all — it is one file on disk — so the portal runs anywhere Node.js does.
 *
 * Set DATABASE_URI to a postgres:// URL to use PostgreSQL instead; nothing
 * else has to change. Worth doing if the portal ever outgrows shared hosting,
 * since SQLite serialises writes and will strain under heavy concurrent use.
 */
const databaseUri = process.env.DATABASE_URI?.trim() ?? "";
const usePostgres = databaseUri.startsWith("postgres://") || databaseUri.startsWith("postgresql://");

// A bare path is accepted too, so DATABASE_URI=./data/hunarsaaz.db works.
const sqlitePath = databaseUri
  ? databaseUri.startsWith("file:")
    ? databaseUri.slice("file:".length)
    : path.resolve(dirname, databaseUri)
  : path.resolve(dirname, "data/hunarsaaz.db");

if (!usePostgres) {
  // SQLite will not create the containing folder itself — it just fails to
  // open with "error 14", which on a fresh deploy looks like a server fault
  // rather than a missing directory. Create it up front.
  fs.mkdirSync(path.dirname(sqlitePath), { recursive: true });
}

const db = usePostgres
  ? postgresAdapter({ pool: { connectionString: databaseUri } })
  : sqliteAdapter({ client: { url: `file:${sqlitePath}` } });

// Note on schema: `npm run dev` creates and updates the tables automatically,
// but a production build cannot — the tooling that does it is a development
// dependency and is not part of the standalone output. A deployment therefore
// ships with data/hunarsaaz.db already created (see "Deploying" in the
// README); an empty database file is not enough, and produces "no such table"
// on every page that reads content.

/**
 * Outgoing email, used for password resets.
 *
 * Configured over SMTP so it can send through the organisation's own mailbox
 * on the hosting account — no third-party service or API key needed. Set
 * SMTP_HOST, SMTP_USER and SMTP_PASS to switch it on.
 *
 * With those unset, Payload falls back to its built-in adapter, which writes
 * the message to the server log instead of sending it. That keeps local
 * development working, but it means a live site with no SMTP configured
 * cannot deliver a password reset to anyone.
 */
const smtpHost = process.env.SMTP_HOST?.trim();
const smtpUser = process.env.SMTP_USER?.trim();
const smtpPass = process.env.SMTP_PASS;
const smtpConfigured = Boolean(smtpHost && smtpUser && smtpPass);

const email = smtpConfigured
  ? nodemailerAdapter({
      defaultFromAddress: process.env.EMAIL_FROM_ADDRESS?.trim() || smtpUser!,
      defaultFromName: process.env.EMAIL_FROM_NAME?.trim() || "Hunarsaaz",
      transportOptions: {
        host: smtpHost,
        port: Number(process.env.SMTP_PORT ?? 587),
        // Port 465 is implicit TLS; 587 upgrades with STARTTLS.
        secure: Number(process.env.SMTP_PORT ?? 587) === 465,
        auth: { user: smtpUser, pass: smtpPass },
      },
    })
  : undefined;

export default buildConfig({
  // Used to build absolute links in emails, so a reset link points at the
  // live site rather than localhost.
  serverURL: process.env.SITE_URL?.trim() || "https://hunarsaaz.pk",
  email,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — Hunarsaaz" },
  },
  // The marketing site already owns /api/{contact,admission,donation,...},
  // so Payload's REST API is mounted out of the way.
  routes: {
    api: "/cms-api",
  },
  collections: [
    Categories,
    Users,
    Media,
    Courses,
    Modules,
    Lessons,
    Enrollments,
    LessonProgress,
    Quizzes,
    QuizAttempts,
    Assignments,
    Submissions,
    SubmissionFiles,
    Discussions,
    DiscussionReplies,
    Certificates,
    Payments,
    LiveSessions,
    LiveAttendance,
    Workshops,
    WorkshopRegistrations,
    WorkshopCertificates,
    PaymentReceipts,
    EmailLog,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "",
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
  db,
  /**
   * Tables added after the portal went live are created here, because a
   * production build cannot build its own schema and the live database — full
   * of students, enrolments and payments — is far too valuable to overwrite
   * with a prepared one. See src/lib/lms/liveSchema.ts.
   */
  onInit: async (payload) => {
    if (!usePostgres) await ensureLiveTables(sqlitePath);
    await seedFirstWorkshop(payload);
  },
  sharp,
});
